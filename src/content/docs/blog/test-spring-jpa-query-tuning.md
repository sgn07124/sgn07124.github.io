---
title: "[테스트] Querydsl 커버링 인덱스로 대용량 페이징 조회 개선하기"
description: "시리즈 기능(2 / 2) 확인용 테스트 포스트입니다. 오프셋 기반 페이징의 성능 병목 원인과 커버링 인덱스·No-Offset 페이징 적용 과정을 정리합니다."
date: 2026-12-20
lastUpdated: 2026-12-20
authors: vlow
series: "JPA 성능 최적화 프로젝트"
seriesOrder: 2
tags:
  - Spring & JPA
  - MySQL
---

> 이 문서는 **블로그 시리즈 UI(2 / 2) 확인을 위한 두 번째 테스트 포스트**입니다.

## 1. 기존 Offset 페이징의 한계

페이지 번호가 커질수록 앞선 레코드를 모두 읽고 버리는 비용이 선형적으로 증가합니다.

```sql
SELECT *
FROM orders
WHERE status = 'PAID'
ORDER BY id DESC
LIMIT 20 OFFSET 100000;
```

## 2. 커버링 인덱스 + No-Offset 전략

1. **커버링 인덱스**: 인덱스만으로 PK 목록을 먼저 조회한 뒤, 필요한 행만 본 테이블과 조인합니다.
2. **No-Offset(커서 기반)**: 직전 페이지의 마지막 `id`를 조건으로 전달해 불필요한 스캔을 제거합니다.

```java
public List<OrderDto> findNextPage(Long lastOrderId, int pageSize) {
    return queryFactory
        .select(new QOrderDto(order.id, order.totalAmount, order.createdAt))
        .from(order)
        .where(
            order.status.eq(OrderStatus.PAID),
            ltOrderId(lastOrderId)
        )
        .orderBy(order.id.desc())
        .limit(pageSize)
        .fetch();
}
```
