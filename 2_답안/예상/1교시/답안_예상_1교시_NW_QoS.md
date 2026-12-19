---
tags: [답안, 예상, 1교시, 네트워크, 기필반파이널]
출처: 기필반 과거 파이널 테스트 1교시 "N/W QoS" (직전 기수 1교시 11번, 판독 불확실) · 2교시판 [[답안_예상_2교시_NW_QoS]] 를 1.4쪽으로 줄임
교시: 1
상태: 초안
분량: 1.4
description: 1교시형 — N/W QoS: 정의 2줄 + 지표(대역폭·지연·패킷손실·지터) 그림 + 관리기술 4분류 표 + IntServ·DiffServ 비교표
---
# 문11) N/W QoS (Quality of Service)

## 답안지 (실전 손글씨 1.4쪽)
> 다시 그리기: `9_시스템/tools/answer_sheet/q26_예상_NW_QoS_1교시.js` · 엔진 출력 used = [22, 8] · 2교시판 `q12_예상_NW_QoS.js`
![[답안_예상_1교시_NW_QoS_1쪽.png]]
![[답안_예상_1교시_NW_QoS_2쪽.png]]

## 목차·구성
- I. 한정된 망 자원의 품질 보장, QoS 정의 (2줄)
- II. QoS 지표 및 관리기술 4가지 분류 — 가. 송신 → 라우터(Queue) → 수신 위에 ①대역폭 ②지연 ③패킷 손실 ④지터 그림 / 나. 관리기술 표 (Queue 관리: FIFO·PQ·CBQ, WFQ · Traffic Shaping: Leaky·Token Bucket · 사전 패킷 폐기: RED·WRED · QoS 보장 기법: IntServ·DiffServ)
- III. QoS 보장 모델, IntServ와 DiffServ 비교 — 표 (서비스 단위·보장 범위·신호 제어·패킷 분류·확장성)

## 줄 수
1쪽 22줄 + 2쪽 8줄 = 30줄 (1교시라 단락 사이 안 띄움) · 밑줄 핵심어: 1쪽 4개(종단 간 서비스 품질 / 지연·지터 / WFQ / RED) · 2쪽 2개(RSVP / Hybrid)

## 외울 것
- 지표 **대지패지** (대역폭·지연·패킷손실·지터) · 관리기술 4분류 **Queue 관리 · Traffic Shaping · 사전 패킷 폐기 · QoS 보장 기법**
- IntServ = Flow별·단대단·RSVP·모든 라우터·확장 제약 / DiffServ = Class별·도메인 내·DSCP·경계 라우터·확장 유연

## 근거
- 정의: ITPE 125회 정관 3교시 해설 p.11 "한정된 네트워크 망의 대역폭을 효율적으로 사용 … 트래픽을 정책 별로 제어하여 인터넷 종단간 서비스 품질을 향상" (2줄로 줄임)
- 관리기술 4분류: 135회 컴시응 2교시 해설 p.21 · KPC 125회 해설 3교시 p.13 (Queue 관리 FIFO·CBQ·PQ·FQ·WFQ / Traffic Shaping Leaky·Token Bucket / 사전패킷폐기 RED·WRED·Tail Drop / QoS 보장기술 IntServ·DiffServ·MPLS)
- 지표 그림: 2교시판 II-가 그림을 5줄로 줄임 · ITPE 지식관리 #584 · 음성·영상 지연·지터 민감 = 140회 정관 2교시 해설 p.19~22
- III 비교표: ITPE 125회 정관 3교시 해설 p.14 · KPC 125회 해설 3교시 p.15 (서비스 단위·QoS 보장 범위·신호제어 RSVP/DSCP·패킷분류 모든/경계 라우터·확장성·망 규모) · Hybrid 연동 = KPC p.15 "규모가 큰 코어에서는 DiffServ, 에지 망에서는 IntServ … Hybrid 모델"
- [보충] (Claude): 지표 그림의 배치(사람 아이콘·X 표시·지터 눈금·"종단 간 측정") · 표 설명 줄임 표현("순차·우선순위·클래스", "예약·클래스 보장") · 표에 "Int/DiffServ"로 줄여 씀
