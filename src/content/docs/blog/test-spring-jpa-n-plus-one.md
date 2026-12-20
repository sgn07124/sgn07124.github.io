---
title: "[테스트] JPA N+1 문제 원인과 Fetch Join · BatchSize로 해결하기"
description: "블로그 UI 및 상세 페이지 확인용 테스트 포스트입니다. JPA 연관관계 조회 시 발생하는 N+1 문제의 원인과 Fetch Join, @BatchSize 적용 기준을 정리합니다."
date: 2026-12-20
lastUpdated: 2026-12-20
authors: vlow
series: "JPA 성능 최적화 프로젝트"
seriesOrder: 1
tags:
  - Spring & JPA
  - MySQL
---

> 이 문서는 **Blog 목록 및 상세 페이지 UI 확인을 위한 테스트 포스트**입니다. 확인 후 자유롭게 삭제하거나 수정하셔도 됩니다.

## 1. N+1 문제란?

연관관계가 맺어진 엔티티를 조회할 때, **최초 1번의 쿼리로 N개의 엔티티를 가져온 뒤** 각 엔티티의 연관 컬렉션에 접근할 때마다 **추가로 N번의 쿼리가 실행되는 현상**입니다.

```java
// 1번의 쿼리로 Order N건 조회
List<Order> orders = orderRepository.findAll();

// 루프를 돌며 orderItems에 접근할 때마다 추가 쿼리 N번 발생
for (Order order : orders) {
    order.getOrderItems().size();
}
```

---

## 2. 주요 해결 전략 비교

| 전략 | 장점 | 주의사항 |
| :--- | :--- | :--- |
| **Fetch Join** | 단일 조인 쿼리로 즉시 로딩 | 컬렉션(`@OneToMany`) 페이징 시 메모리 페이징 경고 발생 |
| **`@EntityGraph`** | 어노테이션으로 간편하게 선언 | 내부적으로 `LEFT OUTER JOIN` 사용, 중복 데이터 주의 |
| **`@BatchSize` / `default_batch_fetch_size`** | 컬렉션 페이징과 함께 안전하게 사용 가능 | `IN` 절 크기(보통 100~1000) 적절히 튜닝 필요 |

---

## 3. 실무 적용 예시

### Fetch Join 적용 (`@ManyToOne` / 단건 연관관계)

```java
@Query("select o from Order o join fetch o.member where o.status = :status")
List<Order> findWithMemberByStatus(@Param("status") OrderStatus status);
```

### 글로벌 `default_batch_fetch_size` 설정 (컬렉션 페이징 대응)

```yaml
spring:
  jpa:
    properties:
      hibernate:
        default_batch_fetch_size: 100
```

## 4. 정리

1. **`ToOne` 관계**는 `Fetch Join`으로 한 번에 조회한다.
2. **컬렉션(`ToMany`) + 페이징**이 필요하다면 `default_batch_fetch_size`를 활용해 `IN` 쿼리로 묶어 조회한다.
3. 운영 배포 전 반드시 SQL 로깅 또는 쿼리 카운트 테스트로 실제 실행 쿼리 수를 검증한다.
