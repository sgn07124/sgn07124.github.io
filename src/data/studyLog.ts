export type StudyCategory = "도서" | "강의" | "프로젝트" | "스터디";
export type StudyStatus = "진행 중" | "완료";

export interface StudyLogEntry {
  title: string;
  category: StudyCategory;
  period: string;
  status: StudyStatus;
  summary: string;
  highlights?: string[];
  tags?: string[];
  link?: {
    label: string;
    href: string;
  };
}

export const CATEGORY_HUES: Record<StudyCategory, number> = {
  도서: 245,
  강의: 125,
  프로젝트: 25,
  스터디: 205,
};

/**
 * 학습 이력 데이터 (최신순으로 위에 추가)
 * 아래 항목들은 예시이며, 실제 이력에 맞게 자유롭게 수정·추가하시면 됩니다.
 */
export const STUDY_LOGS: StudyLogEntry[] = [
  {
    title: "가상 면접 사례로 배우는 대규모 시스템 설계 기초 1, 2",
    category: "도서",
    period: "2026.05 ~ 진행 중",
    status: "진행 중",
    summary:
      "대규모 트래픽 환경에서 확장성·가용성을 확보하기 위한 핵심 아키텍처 패턴과 설계 트레이드오프를 사례별로 정리하고 있습니다.",
    highlights: [
      "처리율 제한 장치, 안정 해시, 키-값 저장소, 분산 ID 생성기 설계",
      "뉴스 피드, 알림 시스템, 채팅 시스템, 웹 크롤러 아키텍처 비교 분석",
    ],
    tags: ["Large-Scale System", "System Architecture"],
    link: {
      label: "정리 문서 보기",
      href: "/docs/large-scale-system/system-design-interview/",
    },
  },
  {
    title: "자바 ORM 표준 JPA 프로그래밍 & Spring Data JPA",
    category: "강의",
    period: "2026.03 ~ 2026.05",
    status: "완료",
    summary:
      "영속성 컨텍스트 동작 원리부터 연관관계 매핑, 프록시, N+1 문제 및 조회 성능 최적화 전략을 실습 중심으로 학습했습니다.",
    highlights: [
      "1차 캐시, 변경 감지(Dirty Checking), 쓰기 지연과 플러시 메커니즘 정리",
      "Fetch Join과 default_batch_fetch_size를 활용한 컬렉션 페이징 최적화",
    ],
    tags: ["Spring", "JPA", "MySQL"],
    link: {
      label: "관련 문서 보기",
      href: "/docs/spring/",
    },
  },
  {
    title: "결제 · 주문 백엔드 시스템 아키텍처 개선",
    category: "프로젝트",
    period: "2026.01 ~ 2026.03",
    status: "완료",
    summary:
      "동시성 이슈와 대용량 조회 병목을 직접 재현하고, 분산 락·캐시 전략·인덱스 튜닝을 적용해 응답 지연과 정합성 문제를 개선했습니다.",
    highlights: [
      "Redis 분산 락과 낙관적/비관적 락 비교 및 재고 차감 동시성 제어",
      "Querydsl 커버링 인덱스 기반 No-Offset 페이징 적용",
    ],
    tags: ["Java", "Spring Boot", "Redis", "MySQL"],
  },
  {
    title: "백엔드 CS · 데이터베이스 심화 스터디",
    category: "스터디",
    period: "2025.10 ~ 2025.12",
    status: "완료",
    summary:
      "매주 운영체제, 네트워크, MySQL InnoDB 내부 구조를 주제로 발표하고 실무 트러블슈팅 사례와 연결해 토론했습니다.",
    highlights: [
      "InnoDB MVCC, 트랜잭션 격리 수준과 갭 락(Gap Lock) 동작 분석",
      "TCP 3-Way Handshake, HTTP/2 멀티플렉싱 및 커넥션 풀 튜닝 정리",
    ],
    tags: ["MySQL", "Network", "Operating System"],
  },
];
