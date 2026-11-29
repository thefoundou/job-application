# Fit — Perplexity, MTS (Software Engineer, Data Platform)

**Verdict: apply with caveats.**

- **Level:** senior/staff; asks 5+ years (Senior). Ryan has ~4.5 years plus a lead title — reachable at Senior.
- **Comp:** $220K – $405K + equity. Above $200k.
- **Location:** SF / Palo Alto / NYC. No remote listed — confirm whether a remote start before March 2027 is possible.

| Requirement | Match | Evidence |
|---|---|---|
| Production data infrastructure | strong | ETL pipeline + transactional outbox → Kafka index refresh; about 2.5M-row backfill |
| Batch and/or streaming at scale | strong/partial | Kafka streaming at Apple; daily Spark (Scala) jobs at DIRECTV |
| Orchestration (Airflow/Dagster) | **gap** | none in profile |
| Python + another backend language | strong | Python, Java, TypeScript |
| Reliability/latency/cost trade-offs | partial | three-phase index migration with runbook and parity checks; per-asset updates replaced full reindexing |
| Supporting ML/AI workflows | partial | serves data to AI agent tooling; UCLA NLP research |
| Data quality, lineage, observability tooling | gap/partial | parity checks only |
| Internal platforms used by many teams | strong | org-wide MCP server; search platform combining 4 source systems |

**Lead with:** outbox → Kafka event-driven pipeline and backfill; Spark batch jobs; platform ownership as tech lead.
**Gaps:** Airflow/Dagster, Databricks/Snowflake, Flink, Iceberg/Delta, ClickHouse — none claimed.
