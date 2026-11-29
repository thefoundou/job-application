# Fit — Decagon, Senior Software Engineer, Data Infrastructure

**Verdict: apply with caveats** — Kafka streaming, ETL, a 2.5M-row backfill and daily Spark batch jobs are real data-infra evidence; ClickHouse, Flink/dbt, Airflow and an observability stack are gaps.

- **Level:** senior IC; asks 5+ years production data infrastructure. Ryan ~4.5 years plus lead title — reachable.
- **Comp:** $200K – $400K + equity. Whole range at or above target.
- **Location:** SF / New York City, **in-office company (5 days a week question on form)**. No remote option stated, so likely start on arrival in NYC (March 2027) — Ryan to decide.
- **Company type:** well-funded AI startup. Preferred.
- **Also flagged:** Decagon — Platform Security (prepared same run).

## Must-haves
| Requirement | Match | Evidence |
|---|---|---|
| 5+ yrs production data infrastructure at scale | partial | ~4.5 yrs; ETL pipeline + outbox-to-Kafka index refresh at Apple; Spark at DIRECTV |
| ClickHouse, Kafka, Flink or dbt | partial | **Kafka strong**; ClickHouse, Flink, dbt gaps |
| HA / low-latency across streaming and batch | partial | per-asset streaming updates replaced full reindexing; daily Spark batch jobs; no p95/p99 numbers in profile |
| Observability (OpenTelemetry, Prometheus/Grafana, Datadog), incident response | **gap** | not in profile |
| Clear writing, ambiguous → simple design | strong | written three-phase migration plan, runbook and parity checks |

Nice-to-haves: CDC (partial — transactional outbox is a CDC-style pattern, Debezium not used); Spark (strong — Scala Spark jobs); Kubernetes (partial); Airflow/Dagster, warehouses, Terraform (gaps).

## Lead with
1. Event-driven index refresh (transactional outbox to Kafka), backfill of about 2.5M rows, per-asset updates instead of full reindexing.
2. Zero-disruption three-phase index migration with plan, runbook and parity checks.
3. Daily Apache Spark (Scala) forecasting jobs at DIRECTV.
