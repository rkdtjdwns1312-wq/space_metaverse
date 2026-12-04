import {validStudentPassword,STUDENT_PASSWORD_HINT} from '../shared/student-password.js';
import {randomBytes,scryptSync,timingSafeEqual} from 'node:crypto';
export class GameError extends Error {}

export const PIN_RULES={attempts:5,lockMs:60_000};

// Called only after successful entry, never in shared player snapshots or world ticks.
export function hasDefaultPin(player){
  const auth=player?.pin;if(!auth?.salt||!auth?.hash)return false;
  return timingSafeEqual(Buffer.from(auth.hash,'hex'),scryptSync('1234',auth.salt,32));
}

export function pinHash(pin){
  if(!validStudentPassword(pin))throw new GameError(STUDENT_PASSWORD_HINT);
  const salt=randomBytes(16).toString('hex');
  return {salt,hash:scryptSync(pin,salt,32).toString('hex'),failures:0,lockedUntil:0};
}

export function checkPin(player,pin){
  if(!validStudentPassword(pin))throw new GameError(STUDENT_PASSWORD_HINT);
  const auth=player.pin,now=Date.now();
  if(auth.lockedUntil>now)throw new GameError('비밀번호를 여러 번 틀렸어요. 1분 후 다시 시도해주세요.');
  const valid=timingSafeEqual(Buffer.from(auth.hash,'hex'),scryptSync(pin,auth.salt,32));
  if(!valid){
    auth.failures++;
    if(auth.failures>=PIN_RULES.attempts){auth.lockedUntil=now+PIN_RULES.lockMs;auth.failures=0;}
    const error=new GameError('비밀번호가 맞지 않아요. 잊었다면 선생님께 알려주세요.');
    error.commitOnError=true;throw error;
  }
  auth.failures=0;auth.lockedUntil=0;
}
