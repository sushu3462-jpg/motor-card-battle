# Vehicle data format

The catalogue file `vehicles.json` is a JSON array. Each object represents one distinct factory grade/specification for a particular market and model-year period.

## Required fields
- `id`: stable unique slug
- `maker`, `name`, `generation`, `grade`
- `year_start` (integer), optionally `year_end`
- `engine.code`, optionally `engine.displacement_cc`, `engine.induction`
- `power_ps`, `weight_kg`
- `drive` (FF / FR / MR / RR / AWD / 4WD etc.)
- `transmission`, `market`
- `sources`: one or more source URLs
- `verification`: `verified` or `unverified`

Optional useful fields: `torque_nm`, `body_type`, `model_code`, `fuel_type`, `gear_ratios`, `dimensions_mm`, `tyres`, `notes`.

## Data rules
1. One record per genuine factory grade/spec combination, not per paint colour or upholstery.
2. Separate grades only where the factory specification meaningfully differs (engine, drivetrain, transmission, equipment/grade identity, market, or model-year revision).
3. Preserve the exact grade name and model/chassis code as published.
4. Do not infer missing values. Omit unknown optional values.
5. Prefer manufacturer catalogues, press releases, official grade-verification pages and period brochures. Use secondary catalogues as cross-checks.
6. Save source URLs and distinguish facts from game-balance estimates.
7. Do not treat this starter project's demo vehicles as verified records.

## Suggested source workflow
- Confirm the generation and production/model-year interval.
- Confirm grade and model code using manufacturer grade-verification resources where available.
- Cross-check engine, output, torque, transmission, drivetrain and weight against the relevant period catalogue/specification sheet.
- Record the exact market (for example `JP`) and source URL.
- Review duplicate IDs and same-spec records before adding.

The in-app JSON importer currently requires a source URL and core identity/performance fields so incomplete records cannot silently enter the catalogue. The browser stores imported records locally; it does not automatically commit them back to GitHub.
