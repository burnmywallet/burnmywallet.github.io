# Where the numbers on the site come from

Every figure on the site is counted from the code, not estimated. This is the method,
so anyone can re-run it. Counted on 18 December 2026 from `main` in each repository.

## Home page: 232 API endpoints · 109 admin screens · 129 database tables

### API endpoints — 232
A registered route, counted as a unique method + path pair.

- **Logistox** 164 — Python AST walk over `app/**/*.py`, counting function decorators
  `@router.<get|post|put|patch|delete>` and `@app.<...>`. 218 decorators, 164 unique
  method + path pairs across 33 router files.
- **Bsocial** 49 — same method over `backend/app/**/*.py` (50 decorators, 49 unique).
- **Dar Analytics** 19 — one file per endpoint under `api/*.php` and `api/v1/*.php`,
  excluding `_bootstrap.php` and the duplicate `slots.php` that exists in both folders.

### Admin screens — 109
A full page template, partials excluded.

- **Logistox** 26 — `frontend/pages/*.html`.
- **Dar Analytics** 83 — `admin/*.php` minus `header.php`, `footer.php`, `_test_form.php`.

### Database tables — 129
Every table the schema creates.

- **Logistox** 34 — `CREATE TABLE` in `database/*.sql` plus `__tablename__` in `app/models`.
- **Dar Analytics** 54 — `CREATE TABLE` across `database/migrations/**/*.sql`.
- **Stock-Movement** 28 — `CREATE TABLE` across `database/**/*.sql`.
- **Bsocial** 13 — `__tablename__` and `op.create_table` in `backend/app/models`
  and `backend/alembic/versions`.

## Project pages

| Project | Figure | Source |
| --- | --- | --- |
| Logistox | 164 API endpoints | as above |
| Logistox | 34 tables | as above |
| Logistox | 33 reports | `_run_*` methods in `app/services/report_service.py` |
| Logistox | 61.5k lines of Python | `find -name '*.py' \| xargs cat \| wc -l` |
| Dar Analytics | 83 admin pages | as above |
| Dar Analytics | 19 API endpoints | as above |
| Dar Analytics | 54 tables | as above |
| Dar Analytics | 40.4k lines of PHP | `find -name '*.php' \| xargs cat \| wc -l` |
| Stock-Movement | 28 tables · 52 PHP files · 34.5k lines · 23 controllers | `database/**/*.sql`, `find -name '*.php'`, `backend/controllers/*.php` |
| Bsocial | 71 tests | `def test_` functions across the repository |
| Bsocial | 13 tables | as above |
| Bsocial | 4 themes | `frontend/src/theme` |

## Not counted, and why

- **Daftar Cloud** carries no numbers: the repository was removed from GitHub, so there is
  nothing left to count. Its page states the status and the design facts instead.
- **"All tests passing"** is not claimed anywhere: the suites are counted, not executed.
