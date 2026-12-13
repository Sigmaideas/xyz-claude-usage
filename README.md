# xyz-usage

XYZ 포탈 첫 화면의 'Claude 한도 사용률' 막대에 내 Claude 구독 한도 사용률을 보내는 Claude Code 확장입니다. XYZ 직원용입니다.

## 설치

먼저 포탈 첫 화면 **AI 사용량 → 연결하기**에서 받은 설정을 `~/.claude/settings.json` 에 넣습니다. 확장은 그 안의 연결 코드를 씁니다.

**데스크톱 앱:** 입력창 옆 **+ → Plugins → Add marketplace** 에 `Sigmaideas/xyz-claude-usage` 를 넣고 **Add plugin** 으로 `xyz-usage` 를 추가합니다.

**터미널:**

```
claude plugin install xyz-usage --marketplace Sigmaideas/xyz-claude-usage
```

설치한 뒤 새로 여는 대화부터 작동하고, Claude 가 답변을 한 번 마치면 첫 값이 나옵니다.

## 보내는 것

- 5시간·주간 한도의 사용률(%)과 초기화 시각
- 누구 것인지 가리는 포탈 연결 코드

대화 내용, 파일, 계정 이메일은 보내지 않습니다. 보내는 곳은 XYZ 포탈 서버 한 곳이고, 연결 코드가 없으면 아무것도 보내지 않습니다.

구독 계정에서만 값이 나오며, 계정에 따라 주간 한도만 나올 수 있습니다.

## 지우기

`claude plugin uninstall xyz-usage`
