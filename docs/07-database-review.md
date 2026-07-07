# Database Review

## Mongoose Schemas
- **Timestamps:** Uniformly applied across all collections via `{ timestamps: true }`.
- **Referential Integrity:** Enforced at the application level via specific ObjectId definitions and validations in Repositories (e.g. verifying user owns the `Note` before deletion).

## Aggregations & Efficiency
- The system heavily utilizes native Mongoose populations (e.g., `.populate("company")`). 
- N+1 queries have been strictly reviewed and eradicated; the Repositories only fetch and combine associated entities exactly once per query call.
- Text search indexing is configured optimally to handle user inputs globally across `Questions`.
