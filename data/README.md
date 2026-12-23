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


## First sourced dataset: Nissan Serena C27 (2018–2019 catalogue specification)

The initial committed catalogue contains 16 distinct drivetrain/grade records based on Nissan's archived Japanese specification sheet:
- 7 gasoline / S-HYBRID 2WD grade records
- 5 gasoline / S-HYBRID 4WD grade records
- 4 e-POWER 2WD grade records

Source: https://history.nissan.co.jp/SERENA/C27/1608/www3.nissan.co.jp/content/dam/Nissan/jp/vehicles/serena/1809/specifications/pdf/serena_specsheet.pdf

The source's grade lineup, model codes, drivetrain, engine/motor data and vehicle weights are represented as separate fields. A grade offered in both 2WD and 4WD is represented by two records because drivetrain and model code differ. Paint colours are not separate records.

For e-POWER, `power_ps` and `torque_nm` represent the traction motor (EM57: 136 PS / 320 Nm); the HR12DE is recorded separately as the generator engine (84 PS / 103 Nm). For gasoline S-HYBRID, the MR20DD engine is recorded at 150 PS / 200 Nm; the SM24 assist motor is noted separately in the record notes rather than added to engine output.

Scope note: these are the 2018 September specification-sheet lineup records, not a claim that every C27 year/update or AUTECH/NISMO conversion has been catalogued. Later model-year changes must be added as separately sourced batches.


## Nissan Serena C27 — additional factory specification batches

Added verified Japanese-market standard-grade records from Nissan's official archived specification sheets:

- **2019-08 facelift specification:** 17 configurations (12 2WD including e-POWER; 5 gasoline/S-HYBRID 4WD).
- **2020-08 specification improvement:** 17 configurations (12 2WD including e-POWER; 5 gasoline/S-HYBRID 4WD).
- **2021-11 late C27 lineup:** 9 configurations (6 2WD; 3 gasoline/S-HYBRID 4WD).

Sources:
- 2019-08-01: https://history.nissan.co.jp/ARCHIVES/PDF/SERENA/C27/20190801/serena_specsheet.pdf
- 2020-08-17: https://history.nissan.co.jp/ARCHIVES/PDF/SERENA/C27/20200817/serena_specsheet.pdf
- 2021-11-24: https://history.nissan.co.jp/ARCHIVES/PDF/SERENA/C27/20211124/serena_specsheet.pdf

The 2019, 2020 and 2021 catalog snapshots are kept as separate period records because Nissan's model codes, available grades and/or published curb weights change. e-POWER records use EM57 traction-motor output (136 PS / 320 Nm) as the vehicle's driving output; HR12DE is recorded as the 84 PS / 103 Nm generator engine. S-HYBRID records use MR20DD driving-engine output (150 PS / 200 Nm), with SM24 assist motor data kept separately. Color-only variations and option-package permutations are not separate vehicle records.

**Coverage note:** this update adds standard factory grades only. AUTECH, AUTECH SPORTS SPEC, Urban CHROME, XV Aero, early 2016–2018 catalog periods and special/conversion vehicles still require separate source-by-source ingestion. Do not treat this file as the complete C27 production history yet.


## Nissan Serena C27 — AUTECH and special editions

Added separate records for Nissan/AUTECH catalogued derivatives (option packages are not counted as separate cars):

- 2019 AUTECH: 2WD, 4WD, AUTECH SPORTS SPEC 2WD, e-POWER AUTECH 2WD.
- 2020 AUTECH: 2WD, 4WD, AUTECH SPORTS SPEC 2WD, e-POWER AUTECH 2WD, e-POWER AUTECH SPORTS SPEC 2WD.
- 2021 AUTECH: 2WD, 4WD, AUTECH SPORTS SPEC 2WD, e-POWER AUTECH 2WD, e-POWER AUTECH SPORTS SPEC 2WD.
- 2020 and 2021 Urban CHROME: e-POWER ハイウェイスターV and ハイウェイスターV, 2WD.
- 2021 XV エアロ: e-POWER 2WD, gasoline/S-HYBRID 2WD and 4WD.

Sources:
- 2019 AUTECH: https://history.nissan.co.jp/ARCHIVES/PDF/SERENA/C27/20190801/serena_autech_specsheet.pdf
- 2020 AUTECH: https://history.nissan.co.jp/ARCHIVES/PDF/SERENA/C27/20200817/serena_autech_specsheet.pdf
- 2021 AUTECH: https://history.nissan.co.jp/ARCHIVES/PDF/SERENA/C27/20211124/serena_autech_specsheet.pdf
- 2020 Urban CHROME: https://history.nissan.co.jp/ARCHIVES/PDF/SERENA/C27/20201217/serena_urbanchrome_specsheet.pdf
- 2021 Urban CHROME: https://history.nissan.co.jp/ARCHIVES/PDF/SERENA/C27/20211124/serena_urbanchrome_specsheet.pdf
- 2021 XV Aero: https://history.nissan.co.jp/ARCHIVES/PDF/SERENA/C27/20211124/serena_xv_aero_specsheet.pdf

AUTECH Safety Package is an equipment/package variation and is not split into another vehicle record. For AUTECH, the published curb weight is used as the catalogue design value; Nissan notes that actual registered weight can vary because AUTECH vehicles are individually inspected/registered. Package-dependent alternate weights are not separate records.


## Nissan Serena C27 — early specifications (2017–2018)

Added two earlier Japanese-market catalogue periods:

- **2017 late catalogue:** 12 standard configurations (S 2WD; X, X Vセレクション, G, ハイウェイスター, ハイウェイスター Vセレクション in 2WD/4WD; ハイウェイスター G 2WD).
- **2018-02 catalogue:** 16 standard configurations (11 2WD including four e-POWER grades; five gasoline/S-HYBRID 4WD configurations).

Sources:
- 2017 late C27 official specification sheet: https://www3.nissan.co.jp/content/dam/Nissan/jp/vehicles/SERENA/pdf/serena_specification.pdf
- 2018-02 C27 official specification sheet: https://www.nissan-cdn.net/content/dam/Nissan/jp/vehicles/serena/1802/pdf/serena_specsheet.pdf

The 2018-02 records are kept distinct from the September 2018 snapshot because grade names, model codes, and published curb weights differ. The 2017 data is explicitly a late-2017 catalogue period; it is not used as a proxy for the August 2016 launch lineup.


## Nissan Serena C27 — 2016 launch and Rider

Added:
- 2016 launch standard grades: S 2WD; X, G and ハイウェイスター in 2WD/4WD; ハイウェイスター G 2WD (8 configurations).
- 2016 AUTECH Rider: 2WD and 4WD.
- 2016 Rider AUTECH 30th Anniversary: 2WD and 4WD (limited run through March 2017).

Sources:
- Nissan 2016-08-24 launch release: https://global.nissannews.com/ja-JP/releases/160824-01-j
- Nissan C27 specification sheet: https://www3.nissan.co.jp/content/dam/Nissan/jp/vehicles/SERENA/pdf/serena_specification.pdf
- AUTECH 2016 Rider brochure/specification: https://www.autech.co.jp/history/sv/serena_rider_2016.pdf
- AUTECH Rider 30th Anniversary brochure/specification: https://www.autech.co.jp/history/sv/serena_rider_30th.pdf

The ProPILOT Edition is treated as an equipment/package variation of the corresponding mechanical grade, not duplicated as a separate powertrain/vehicle configuration. Standard launch weights are taken from the Nissan C27 specification sheet; AUTECH Rider weights are from AUTECH's specification tables.


## Nissan Serena C27 — 2017 Rider series

Added all six configurations listed in Nissan's Rider series specification sheet:
- ライダー 2WD / 4WD
- ライダー Vセレクション 2WD / 4WD
- ライダー Vセレクション ブラックレザー 2WD / 4WD

Source: https://www.nissan-cdn.net/content/dam/Nissan/jp/vehicles/SERENA/pdf/serena_rider_specification.pdf

The three equipment/grade names are separate because Nissan lists distinct factory Rider series specifications and published curb weights. ProPILOT Edition is not split as a separate mechanical record.


## Nissan Serena C27 — 2018 AUTECH introduction

Added the initial AUTECH lineup released in February 2018:
- AUTECH 2WD (1700 kg)
- AUTECH 4WD (1780 kg)
- AUTECH SPORTS SPEC 2WD (1740 kg)

Source: https://www.nissan-cdn.net/content/dam/Nissan/jp/vehicles/serena/1801/pdf/serena_autech_specification.pdf
These are kept separate from the later 2019 facelift AUTECH records because the published curb weights and specification period differ.


## C27 ingestion checkpoint

Current vehicles.json contains **129 verified Japanese-market C27 Serena passenger-car configurations**, grouped by catalogue period:

| Period | Records |
|---|---:|
| 2016 launch | 12 |
| 2017 late catalogue | 18 |
| 2018 catalogue periods (February and September, including initial AUTECH) | 35 |
| 2019 facelift | 21 |
| 2020 specification improvement / Urban CHROME | 24 |
| 2021 late lineup / XV Aero / Urban CHROME / AUTECH | 19 |
| **Total** | **129** |

All 129 entries have a unique ID and the required grade, model code, drivetrain, year period, engine, power, torque, curb weight, seating capacity, source URL and verified status. Catalogue snapshots remain separate where grade availability, model code or published specification changes.

**Scope boundary:** this checkpoint covers Japanese-market passenger-car grades and the documented Rider/AUTECH/Urban CHROME/XV Aero derivatives. It does not yet enumerate every Life Care Vehicle (LV) conversion, step-type conversion, wheelchair/seat-lift conversion, commercial/base-B derivative, or every equipment-only package. ProPILOT and Safety Package variations are not duplicated when the underlying vehicle specification is unchanged. Those conversion/body variants require their own separate source-backed batch before claiming every C27 catalogued body configuration is covered.


## C27 data audit — 2026-12-23

A post-ingestion audit checked required fields, unique IDs, source URL formats, numeric specs, catalogue-period grouping, and selected official specification tables. Corrections applied:
- 2017 Rider 2WD entries corrected from the invalid `DAA-CGC27` to Nissan's published `DAA-GC27` model code.
- 2018-02 e-POWER XV corrected from `DAA-HC27` to `DAA-HFC27`; the official February 2018 specification sheet lists e-POWER X as HC27 and e-POWER XV / e-POWER Highway STAR variants as HFC27.
- 2016 Rider and Rider 30th Anniversary records now cite their actual AUTECH specification brochures and launch material rather than the generic Nissan Serena launch release alone.

Audit caveats:
- February 2018 and September 2018 are separate catalogue snapshots even though both have `year_start: 2018`; their IDs preserve the distinction. The schema does not yet carry a dedicated month-level catalogue date field.
- The standard grade snapshots and AUTECH/Urban CHROME/XV Aero PDFs are published catalogue snapshots, not a VIN-level or every-month production registry.
- AUTECH/Rider curb weights are catalogue design values; AUTECH explicitly notes that actual registered weight can vary after individual inspection/registration.
- This audit validates structure and the cited source tables sampled here; it does not certify every field in every one of the 129 rows as independently rechecked.


## Catalogue period field — 2026-12-23

All 129 C27 records now include `catalogue_period`, a human-readable source-snapshot label displayed in the garage alongside model year. This distinguishes February 2018 and September 2018 snapshots, as well as the August 2020 standard specification update from the December 2020 Urban CHROME launch. Values are source-snapshot labels, not claims that every individual vehicle was manufactured in that month.

| Catalogue snapshot | Records |
|---|---:|
| 2016-08 launch | 12 |
| 2017 late catalogue | 18 |
| 2018-02 catalogue | 19 |
| 2018-09 catalogue | 16 |
| 2019-08 facelift | 21 |
| 2020-08 specification update | 22 |
| 2020-12 Urban CHROME | 2 |
| 2021-11 late lineup | 19 |
| **Total** | **129** |


## First-generation Toyota WISH — 2026-12-23

Added an initial source-backed batch of 17 Japanese-market first-generation WISH records (ZNE10G / ZNE14G / ANE10G / ANE11W), covering the 2003 launch, early 2004 catalogues, 2004 NEO Edition, 2005 catalogue, 2007 L Edition variants, and 2008 X Limited variants.

- 1.8L records use 1ZZ-FE; FF is 132 PS / 170 Nm and 4WD is 125 PS / 161 Nm.
- 2.0L records use 1AZ-FSE (D-4), 155 PS / 192 Nm.
- 1.8L models use 4AT; 2.0L models use CVT. Z is the 6-seat wide-body grade; other listed grades are 7-seat.
- Factory equipment/special editions are included only where a distinct catalogue grade is documented. Paint colors are not separate records.
- These 17 records are an initial verified batch, not yet a claim of exhaustive coverage of every first-generation WISH catalogue snapshot or every factory package. Continue expanding only when grade, model code, drivetrain, weight, and output can be supported by source material.

Primary catalogue references include Toyota's historical vehicle lineage and Toyota U-Car catalogue pages:
- https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60007858/index.html
- https://toyota.jp/ucar/catalog/brand-TOYOTA/car-WISH/200301/10001678/
- https://toyota.jp/ucar/catalog/brand-TOYOTA/car-WISH/200304/10004061/
- https://toyota.jp/ucar/catalog/brand-TOYOTA/car-WISH/200405/10020508/
- https://toyota.jp/ucar/catalog/brand-TOYOTA/car-WISH/200509/10029625/
- https://toyota.jp/ucar/catalog/brand-TOYOTA/car-WISH/200706/10041560/
- https://toyota.jp/ucar/catalog/brand-TOYOTA/car-WISH/200806/10048920/


## First-generation Toyota WISH expansion — batch 2 — 2026-12-23

Added 11 additional Japanese-market catalogue configurations to the first-generation WISH set. This batch focuses on previously missing 1.8L X-package and special-edition combinations:
- 2004-04 X S Package: FF and 4WD.
- 2005-09 facelift: X Aero Sports Package FF/4WD and X E Package FF.
- 2006-04 X Limited: FF and 4WD.
- 2007-06 L Edition / Aero Sports Package L Edition: 4WD counterparts.
- 2008-06 X Aero Sports Package Limited: FF and 4WD.

The records use the published 1ZZ-FE output split (132 PS / 170 Nm for FF; 125 PS / 161 Nm for 4WD), 1,794 cc displacement, 4AT, 7 seats, and catalogue curb weights of 1,300 kg (FF) / 1,400 kg (4WD). Toyota/Gazoo catalogue entries are linked per configuration. These are catalogue snapshots and special-edition records, not color variants.

Batch 2 adds 11 records; first-generation WISH currently has 28 records across both batches. Coverage is still being expanded and should not be described as a complete registry of every first-generation catalogue month/package.


## First-generation Toyota WISH — final expansion batch — 2026-12-23

Final expansion batch added 9 additional source-referenced catalogue configurations:
- 2004-05 X NEO Edition: 1.8L FF and 4WD.
- 2005-09 facelift catalogue: missing 1.8L X 4WD.
- 2008-06 final catalogue snapshot: 1.8L X FF/4WD, X Aero Sports Package FF/4WD, 2.0L G, and 2.0L Z.

The Toyota/Gazoo model catalogue describes the first-generation WISH range as 1.8L X and 2.0L G/Z, with FF and active-torque-control 4WD availability for the 1.8L line; the Z is the 6-seat wide-body grade. It also identifies the 1.8L 4AT and 2.0L CVT split. See https://gazoo.com/catalog/maker/TOYOTA/WISH/200301/ and Toyota's model archive https://toyota.jp/ucar/catalog/brand-TOYOTA/car-WISH/.

The first-generation WISH dataset now contains 37 catalogue records across the three batches. This is the completed project batch for the requested ZNE1#G / ANE10G / ANE11W scope; records represent documented grade/drivetrain/catalogue combinations, not every monthly production change, dealer option, color, or individual vehicle. As with the rest of the catalogue, the record count must not be interpreted as a count of unique mechanical powertrains.


## Second-generation Toyota WISH (ZGE2#G / ZGE2#W) — batch 1

- Added 6 launch-catalogue records for the Japanese-market second-generation WISH (April 2009).
- Covered launch grades: 1.8X (FF/4WD), 1.8S (FF/4WD), 2.0G (FF), and 2.0Z (FF).
- 1.8L 2ZR-FAE and 2.0L 3ZR-FAE engine outputs are recorded separately by drivetrain where applicable.
- 2.0Z is represented as a 6-seat model; the other listed launch grades are 7-seat.
- This is batch 1, not a claim that all 2009–2017 catalogue snapshots or special editions are complete. Color-only variants are not separate records.
- Sources: Toyota vehicle-lineage specifications and Toyota GAZOO catalogue.


## Second-generation Toyota WISH (ZGE2#G / ZGE2#W) — final batch

- Added 31 additional Japanese-market catalogue configurations across the 2010 X HID Selection, 2011 S Monotone, 2012-04, 2014-04, and 2015-05 catalogue periods.
- Covered factory grades and drivetrains: 1.8X, 1.8X HID Selection, 1.8G, 1.8A, 1.8S, 1.8S Monotone, and 2.0Z. Where offered, FF/4WD are distinct mechanical configurations.
- 1.8L 2ZR-FAE and 2.0L 3ZR-FAE outputs reflect the applicable catalogue period; the 2015 specification sheet records 143 PS / 173 Nm (1.8L FF), 130 PS / 161 Nm (1.8L 4WD), and 152 PS / 193 Nm (2.0Z).
- 2.0Z is a 6-seat configuration; the 1.8 grades listed here are 7-seat.
- The second-generation WISH project batch now covers the launch and selected major catalogue updates through the final 2015-05 lineup. This is not a claim that every monthly catalogue revision, dealer option, or welfare conversion is represented. Color-only variants are not separate records.
- Sources include Toyota catalogue pages and the official 2015 specification sheet.


## Daihatsu PYZAR (G301G / G303G / G311G / G313G)

- Added 32 distinct Japanese-market factory grade / drivetrain / transmission configurations across the 1996–2000 lineup.
- Repeated catalogue snapshots with unchanged mechanical specifications are merged into one record; the supported year range and source-period span are retained. No paint-color or unchanged-catalogue duplicate records are created.
- Covered 1.5L HE-EG (1498cc, 100PS / 127.5Nm) and 1.6L HD-EP (1589cc, 115PS / 140.2Nm), with 5MT/4AT and FF/4WD combinations where offered.
- Early 1.5L 4WD is G313G; from the 1.6L-era update, 4WD 1.6L uses G311G. 1.5L FF uses G303G; 1.6L FF uses G301G.
- Grades include CL, CX, Aero Custom, CL Limited, CL Aero Version, and Aero Down Custom as applicable by catalogue period.
- The initial 56 snapshot rows were audited and reduced to 32 unique specifications by merging 24 unchanged-spec repeats. The current dataset therefore avoids counting the same unchanged factory configuration multiple times.
- Some weights are catalogue-spec values by transmission/grade; confirm a specific trim's original brochure before treating a weight as registration-level exact.
- Sources: Daihatsu U-CATCH catalog, Daihatsu official 1998 press release, Toyota GAZOO catalog, and published engine/spec tables.


## Opel ADAM (M13)
- 欧州市場向けのエンジン／変速機別仕様を8件追加。
- 1.2、1.4 87PS/100PS、1.4 LPG、1.0 Turbo 90PS/115PS、1.4 TurboのADAM Sを収録。
- 色・内装パッケージ違いは独立車両として登録していない。


## Opel ADAM (M13) — Europe
- ADAM／ADAM ROCKS／ADAM ROCKS Sのエンジン・変速機別仕様を計14件収録。
- 1.2、1.4 87PS/100PS、1.4 LPG、1.0 Turbo 90PS/115PS、1.4 Turbo 150PS（S系）を対象。
- 色・内装パッケージ違いは独立車両として登録していない。車両重量はエアコン装着時の代表値。
- パイザーの同一仕様カタログ重複24件を統合し、パイザーは32件に整理。
- 総登録件数（この更新時点）：249件。
