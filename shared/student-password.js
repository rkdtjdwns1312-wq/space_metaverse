// Match HTML string lengths; preserve exact characters, including spaces.
export const STUDENT_PASSWORD_MIN=4;
export const STUDENT_PASSWORD_MAX=64;
export const STUDENT_PASSWORD_HINT='비밀번호는 문자·숫자·기호를 사용해 4~64자로 입력해 주세요.';
export function validStudentPassword(value){
  return typeof value==='string'&&value.length>=STUDENT_PASSWORD_MIN&&value.length<=STUDENT_PASSWORD_MAX&&!/[\u0000-\u001f\u007f]/.test(value);
}
