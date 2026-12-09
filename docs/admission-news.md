# Automatic admission news

`#/news` displays official Ministry and university/college links. Data lives in
`data/admission-news.json`; `data/admission-news.mjs` adapts it for React.
No AI API key or database credential is required.

The Ministry website timed out from GitHub-hosted runners during live tests.
With the owner's permission, the workflow sets `NEWS_MOET_READER=true` to read
only the configured public Ministry listings/articles through `markdown.new`.
This is a third-party format-conversion/transport dependency, not an official
Ministry API or a generated summary. It needs no account, API key or payment.
The provider currently documents 500 requests/day/IP; this source uses at most
two listings plus 12 candidate articles per default run. HTTP errors, rate limits,
missing source identity or invalid extraction preserve existing data.

Each converted response must name the exact requested official `URL Source`.
Publication dates must be standalone dates immediately following the same
official article link and title in the Ministry listing. The article must have
the same headline and sufficient body text. No date is guessed from a URL, body,
footer or related story. Reader-collected records/events retain `retrievedVia`
and `publicationEvidence`; existing editorial records remain unchanged.
Only excerpts, not entire converted articles, are published. No authenticated
UniGate page, user data, cookie, database credential or API secret goes to the reader.

The workflow also keeps `NEWS_MOET_RELAY=true` as a fallback through UniGate's
Vercel `/api/news-source` endpoint. The dedicated function is
configured in Singapore (`sin1`) close to the source; the application's other
functions keep their existing region. The endpoint only
allows the two Ministry listing paths and their official article URLs, verifies
redirects/TLS, limits response size/time, returns JSON (never executable HTML),
and caches successful responses for 30 minutes. It never touches MySQL or forwards
credentials. The collector still validates the original source URL, title, date
and content, and keeps direct HTTP/browser fallback if the relay fails. All other
sources are read directly. Local collection defaults to direct access.

### Verified status — 1 December 2026

The approved public-reader path succeeded on a real GitHub-hosted Ubuntu run:
two Ministry listing pages read, two article bodies/title/date matches verified,
zero source errors. Both articles were existing editorial entries, so the result
was two duplicates and no data changes. Validation and production build passed.
This verifies cloud collection through the reader; it does not mean direct
GitHub/Vercel access to the Ministry server has recovered. New eligible articles
use the existing bot/Vercel publication steps, while unchanged data needs no deploy.

Verified Ministry run (400-day diagnostic window):
https://github.com/hminhtri-cloud/unigate-web/actions/runs/46555975920

The daily workflow now enables this transport with its usual 60-day window.
Older existing articles remain published even when outside that window. A source
can be healthy and produce zero new articles; that must not be labelled a failure.
The publication-enabled 60-day run also succeeded: two listing pages read, zero
errors, both dated candidates outside the window, unchanged 68-article document,
and correctly no bot commit/deployment. Publication-mode check:
https://github.com/hminhtri-cloud/unigate-web/actions/runs/46556370270

Validation: 24 news tests passed on GitHub; all 59 tests (including the MySQL
integration tests with the local development environment) and Vite build passed
in the isolated release worktree.

The manual `Diagnose Ministry connectivity` workflow is only a network probe.
Its green status means the probes ran, not that the source was reachable: inspect
the logged HTTP/TLS results. It never publishes data or runs on a schedule.

### Earlier deployment evidence — 26 November 2026

The workflow is active in `hminhtri-cloud/unigate-web`. Real GitHub runs have
collected school articles, committed with `github-actions[bot]`, and confirmed
successful Vercel deployment. A full 100-source run read listing pages for 93
sources (not 93 fully verified feeds); per-source failures remain in its artifact.

**Historical blocker before the public-reader path:** automatic Ministry
collection from cloud was not working.
Direct GitHub access returned `ETIMEDOUT`, and the separate Singapore relay
returned `ECONNRESET`. Browser, HTML retry and IPv4 preference were tried. Local
Ministry collection succeeds. Existing Ministry records stay published, but this
could not be described as successful daily Ministry ingestion. Direct collection
needs an execution network that can actually reach `moet.gov.vn`; never
disable certificate verification or label cached third-party text as verified
official content to hide the failure. The remaining sources can continue running.

Successful full run: https://github.com/hminhtri-cloud/unigate-web/actions/runs/45788392840
Successful bot publication: https://github.com/hminhtri-cloud/unigate-web/actions/runs/45787979757

## Run locally

```sh
npm ci
npx playwright install chromium
npm run news:check
# Report only; no data changes, commits or pushes:
npm run news:collect -- --sources MOET,UIT,TDTU,UTC2 --lookback-days 400
# Exercise the same approved reader transport as GitHub:
NEWS_MOET_READER=true npm run news:collect -- --sources MOET --lookback-days 400
# Write validated data locally:
npm run news:update -- --sources MOET,UIT,TDTU,UTC2 --lookback-days 400
node --test tests/news*.test.mjs
npm run build
```

Omit `--sources` to try all 100 configured sources: Ministry + 99 schools/campuses.
Only explicit official catalogue/profile hosts are trusted. A configured source
is not a claim that every article on it can be extracted. Some sources require
additional adapters or block automated visits. See the per-source report.

Default lookback is 60 days, overlapping across daily runs; publication year and
admission year are distinct. Change the target `admissionYear` in the JSON for a
new season. Limits: 12 candidate articles/source (configurable 1–40), 3 concurrent
sources, 90-second source (180 seconds with the Ministry reader) and 25-minute
total budgets. Deep or unusually busy
archives may require a larger candidate limit or additional configured entries.

## Verification and output

- Require official final URL, headline, article body and explicit publication date.
- Follow only allowlisted redirects/canonical links. Reject homepages, external
  canonical hosts, invalid/future dates, other admission cycles and missing facts.
- Never infer publication date from filenames, current-date widgets or related
  stories. No CAPTCHA bypass or disabled certificate verification.
- Excerpts are copied from source text, labelled as such, never generated by AI.
  Eight existing editorial summaries retain their review and are not overwritten.
- Deduplicate canonical URL, source/title/date, and content fingerprint. Preserve
  discovery time and ID when an automatically collected article changes.
- Rules determine relevance, category and draft status; this is not semantic AI
  verification and may miss unusual wording. Read the original for full conditions.
- Scope is prospective THPT students: exclude postgraduate/specialist, second-degree,
  distance, working-adult and secondary-vocational notices, scholarship payment
  lists for existing students, and multi-year archive indexes. Previously automatic
  items that now fail these scope rules are removed and counted in the report;
  source outages never remove articles and editorial records are preserved.
- Preserve previous data if a source fails; atomically replace JSON after validation.
- `artifacts/news/` contains `report.json`, `summary.md`, `proposed-news.json`.
  Reports distinguish zero matches, parse skips, network failures and time budgets.
  They are ignored by Git. A dry run still saves the proposed document for review.

## GitHub Actions and Vercel

`.github/workflows/admission-news.yml` schedules collection around **07:17 Vietnam**
daily. GitHub scheduling can be delayed; inactive public repositories can have
schedules disabled. The default branch must contain the workflow.

**Run workflow** defaults to `publish=false`: collect, test, validate, build and
upload reports only. `publish=true` allows publication. Publication is restricted
to `hminhtri-cloud/unigate-web`, the repository confirmed by existing Vercel commit
statuses. The workflow stages **only** `data/admission-news.json`; no changes means
no commit or deployment. Concurrent human pushes cause a normal push failure,
never a force push. A later run can retry.

`GITHUB_TOKEN` needs `contents:write`, subject to branch/organization policies.
Commits made with it do not start further GitHub workflows, so this workflow
performs its own validation/build. Vercel Git integration must actually accept
the bot commit. The workflow waits up to 7.5 minutes for its Vercel commit status;
a missing/failed deployment fails the job even if the Git push succeeded.

If required, create a deploy hook for the correct Vercel project/branch and save
it as the repository secret `NEWS_VERCEL_DEPLOY_HOOK`. Leave it unset when Git
integration works, to avoid a duplicate deployment request. Never store the URL
in source control. The optional hook still requires end-to-end verification.

Reports/proposed data are uploaded even on failure and retained 30 days. Review
Actions Summary and GitHub failure notifications (according to account settings).
There is no separate email/chat alert integration.

## Activation check

1. Run report-only on GitHub; inspect the artifact and per-source errors.
2. Run publication; check the resulting commit status and production news page.
3. Repeat: the same articles must not create duplicates or an unnecessary commit.
4. Confirm the daily schedule is active. Local files alone do not activate it.
