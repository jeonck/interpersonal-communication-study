# 커뮤니케이션 메타인지 스터디

[*Interpersonal Communication: A Mindful Approach to Relationships*](https://milnepublishing.geneseo.edu/interpersonal-communication-2nd/) (Wrench, Punyanunt-Carter, Thweatt)의 14개 장 구조를 따라, **읽고 끝내지 않고 직접 꺼내 말하며 공부**하도록 만든 한국어·영어 정적 웹앱입니다. 빌드 과정이 없습니다.

**사이트:** https://jeonck.github.io/interpersonal-communication-study/

## 기능

| 메뉴 | 내용 |
|---|---|
| 교재 | 챕터별 직관 한 줄, 핵심 원칙, 실천 단계, 흔한 실수, 용어, 기억술, 말하기 과제 |
| 카드 | 용어와 흔한 실수 카드(간격 반복 1·3·7·14·30일). 답 보기 전 예측 후 실제 결과 기록 |
| 상황대응 | 40개 상황(듣기, 나 전달법, 비언어, 갈등, 지각, 문화, 디지털, 직장). 가장 효과적인 반응 고르기 + 확신도 |
| 사례분석 | 직접 쓴 사례 6건. 읽기 전 점수 예측, 원인·대안 판단 + 확신도 |
| 퀴즈 | 챕터별 개념 객관식 + 확신도. 확신 오답은 착각 노트로 |
| 말하기랩 | 예측 점수 → 타이머를 켜고 말하기(또는 개념 백지복습) → 체크리스트 자기 채점 |
| 암기법 / 내 기록 | 챕터별 틀, 확신도 보정 차트, 약점 유형, JSON 내보내기·가져오기 |

한국어/영어 전환 버튼을 지원하며, 학습 기록은 브라우저 `localStorage`에만 저장됩니다.

## 구조

```
index.html, style.css, app.js
data/util.js   챕터 데이터 변환(ko|en 문자열 → 쌍)
data/a.js b.js 챕터 1~14
data/edit.js   상황대응 문제은행
data/read.js   사례분석
```

## 라이선스와 출처

원서는 **CC BY-NC-SA 4.0** 입니다. 이 앱의 요약·체크리스트·문항·사례는 직접 작성한 파생물로, 변경 사항을 밝히고 같은 **CC BY-NC-SA 4.0** 으로 비영리 목적에 한해 공개합니다. 원저자·출판사의 보증을 받은 것이 아닙니다. 요약은 제가 작성한 것이라 원문과 다를 수 있으니, 정확한 내용은 원문에서 확인하세요.
