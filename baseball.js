const readline = require('readline');

// 야구 카운트 클래스
class BaseballCounter {
  constructor() {
    this.balls = 0;
    this.strikes = 0;
    this.outs = 0;
  }

  getStatus() {
    return `${this.balls}B ${this.strikes}S ${this.outs}O`;
  }

  addBall() {
    this.balls++;
    console.log(`\n=> 볼!`);
    if (this.balls === 4) {
      console.log("=> ⚾ 볼넷! (타자 출루, 볼/스트라이크 초기화)");
      this.resetBattingCount();
    }
  }

  addStrike() {
    this.strikes++;
    console.log(`\n=> 스트라이크!`);
    if (this.strikes === 3) {
      console.log("=> ⚡ 삼진 아웃! (타자 아웃, 볼/스트라이크 초기화)");
      this.addOut(true); // 삼진으로 인한 아웃 표시
    }
  }

  addOut(isStrikeOut = false) {
    this.outs++;
    if (!isStrikeOut) {
      console.log(`\n=> 아웃!`);
    }
    
    this.resetBattingCount();

    if (this.outs >= 3) {
      console.log("=> 🔄 쓰리 아웃! 공수 교대 (모든 카운트 초기화)");
      this.resetAll();
    }
  }

  addFoul() {
    if (this.strikes < 2) {
      console.log("\n=> 파울! (스트라이크 하나 증가)");
      this.addStrike();
    } else {
      console.log("\n=> 파울! (2스트라이크 이후 카운트 변화 없음)");
    }
  }

  // 변경된 안타 로직 (확률 적용)
  addHit() {
    // 0부터 99까지의 난수 생성
    const rand = Math.floor(Math.random() * 100); 
    let hitResult = "";

    // 제시된 확률: 안타 60%, 2루타 15%, 3루타 5%, 홈런 10% (합계 90%)
    // 빈 10%를 1루타(안타)에 포함하여 100%를 맞춤 (안타 70%)
    if (rand < 70) {
      hitResult = "💥 안타(1루타)!";        // 0~69 (70%)
    } else if (rand < 85) {
      hitResult = "☄️ 2루타!!";             // 70~84 (15%)
    } else if (rand < 90) {
      hitResult = "🚀 3루타!!!";            // 85~89 (5%)
    } else {
      hitResult = "🎆 홈런!!!!";            // 90~99 (10%)
    }

    console.log(`\n=> ${hitResult} (타자 출루, 볼/스트라이크 초기화)`);
    this.resetBattingCount();
  }

  resetBattingCount() {
    this.balls = 0;
    this.strikes = 0;
  }

  resetAll() {
    this.balls = 0;
    this.strikes = 0;
    this.outs = 0;
  }
}

// 터미널 입출력 설정
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const counter = new BaseballCounter();

// 대화형 테스트 메뉴 함수
function askAction() {
  console.log(`\n============================`);
  console.log(`⚾ 현재 전광판: [ ${counter.getStatus()} ]`);
  console.log(`============================`);
  console.log(`1: 볼(B)  2: 스트라이크(S)  3: 파울(F)  4: 안타(H)  5: 아웃(O)  0: 종료`);
  
  rl.question('동작을 선택하세요 (0~5): ', (answer) => {
    switch(answer) {
      case '1': counter.addBall(); break;
      case '2': counter.addStrike(); break;
      case '3': counter.addFoul(); break;
      case '4': counter.addHit(); break;
      case '5': counter.addOut(); break;
      case '0':
        console.log("\n테스트를 종료합니다. 수고하셨습니다!");
        rl.close();
        return; // 루프 종료
      default:
        console.log("\n❌ 잘못된 입력입니다. 0에서 5 사이의 숫자를 입력해 주세요.");
    }
    
    // 다시 입력 받기 (재귀 호출)
    askAction();
  });
}

// 프로그램 시작
console.log("플레이볼! 야구 카운트 테스트 프로그램을 시작합니다.");
askAction();