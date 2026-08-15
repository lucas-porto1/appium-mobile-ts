declare module 'allure-commandline' {
  import type { ChildProcess } from 'node:child_process';

  type AllureCommandline = (arguments_: string[]) => ChildProcess;

  const allureCommandline: AllureCommandline;

  export default allureCommandline;
}
