---
title: "[테스트] Redis 캐시 스탬피드(Cache Stampede) 원인과 대응 전략"
description: "시리즈가 적용되지 않은 일반 블로그 포스트 확인용 테스트 문서입니다. 인기 키 만료 시 동시에 DB 부하가 몰리는 캐시 스탬피드 현상과 대응 패턴을 정리합니다."
date: 2026-12-19
lastUpdated: 2026-12-19
authors: vlow
tags:
  - Redis
---

> 이 문서는 **시리즈가 적용되지 않은 일반 블로그 포스트 UI 확인용 테스트 문서**입니다.

## 1. 캐시 스탬피드(Cache Stampede)란?

트래픽이 집중되는 캐시 키의 TTL이 만료되는 순간, 수많은 요청이 동시에 **Cache Miss**를 겪으면서 일제히 원본 DB로 몰려 장애로 이어지는 현상입니다.

## 2. 대표 대응 전략

- **분산 락(Mutex / Singleflight)**: 최초 1개 요청만 DB를 조회해 캐시를 갱신하고 나머지 요청은 대기
- **PER (Probabilistic Early Recomputation)**: TTL 만료 직전에 확률적으로 백그라운드 갱신 수행
- **TTL Jitter**: 동일한 시점에 대량 키가 동시에 만료되지 않도록 만료 시간에 무작위 편차 추가

```java
// TTL에 0~60초 랜덤 Jitter 적용 예시
long baseTtlSeconds = 300L;
long jitter = ThreadLocalRandom.current().nextLong(0, 60);
redisTemplate.opsForValue().set(key, value, Duration.ofSeconds(baseTtlSeconds + jitter));
```
