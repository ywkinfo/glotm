import { describe, expect, it } from "vitest";

import { liveShellProducts } from "../products/registry";
import { buildProductPath } from "../products/shared";
import {
  briefIssues,
  getBriefIssueBySlug,
  getBriefLastModified,
  getLatestBriefIssue,
  resolveBriefCorrection,
  resolveBriefExpiry
} from "./archive";
import { briefDiscoveryStartOn, hasCanonicalJurisdiction } from "./discovery";

describe("brief archive", () => {
  it("surfaces the newest brief as the latest visible issue", () => {
    expect(getLatestBriefIssue()?.slug).toBe(briefIssues[0]?.slug);
    expect(getLatestBriefIssue()?.slug).toBe("2026-11-us-seventh-circuit-schedule-a-jurisdiction-service");
    expect(getBriefIssueBySlug("2026-11-us-seventh-circuit-schedule-a-jurisdiction-service")?.title).toBe(
      "2026년 11월 Hot Global TM Brief | 미국 제7순회항소법원, Schedule A 위조품 소송에 제동 — 배송 가능 화면만으로 대인관할 부족, 중국 피고 이메일 송달도 제한"
    );
    expect(getBriefIssueBySlug("2026-11-wipo-madrid-rules-representative-cancellation-email")?.title).toBe(
      "2026년 11월 Hot Global TM Brief | WIPO 마드리드 시스템 개정 규칙, 11월 1일 발효 — 국제상표 대리인 선임 취소 서식 의무화 및 이메일 변경 관리 강화"
    );
    expect(getBriefIssueBySlug("2026-10-cnipa-implementing-rules-guidelines-draft")?.title).toBe(
      "2026년 10월 Hot Global TM Brief | 개정 중국 상표법 후속 지침이 나왔습니다 — 2027년 시행 전 3년 불사용 직권 취소와 10만 위안 과태료에 맞춰 상표 재고조사를 시작할 때입니다"
    );
    expect(
      getBriefIssueBySlug("2026-09-jpo-kumamoto-deadline-relief")?.title
    ).toBe(
      "2026년 9월 Hot Global TM Brief | 일본 기한을 놓쳤다면 경로가 셋입니다 — 신청이 필요 없는 일괄연장, 재외자 2개월, 그리고 갱신만 따로 걸리는 6개월"
    );
    expect(
      getBriefIssueBySlug("2026-09-mexico-lfppi-gazette-transitional-confirmation")?.title
    ).toBe(
      "2026년 9월 Hot Global TM Brief | 관보 부칙을 확인했습니다 — 멕시코에서 진행 중인 건은 접수 당시 규칙으로 끝나고, 온라인 침해 절차는 아직 시작되지 않았습니다"
    );
    expect(
      getBriefIssueBySlug("2026-09-mexico-lfppi-transitional-scope-correction")?.title
    ).toBe(
      "2026년 9월 Hot Global TM Brief | 정정 — 멕시코 새 시행규칙이 진행 중인 건에 이미 적용된다고 단정한 것은 근거가 없었습니다"
    );
    expect(getBriefIssueBySlug("2026-09-uspto-madrid-efiling-cutover")?.title).toBe(
      "2026년 9월 Hot Global TM Brief | 미국을 본국관청으로 하는 국제출원 창구가 10월 1일 Madrid e-Filing으로 일원화됩니다 — 9월 30일 전에 계정과 수수료 경로를 정리할 때입니다"
    );
    expect(getBriefIssueBySlug("2026-09-mexico-lfppi-regulations-in-force")?.title).toBe(
      "2026년 9월 Hot Global TM Brief | 멕시코 시행규칙이 32년 만에 교체돼 7월 22일 발효됐습니다 — 진행 중인 건의 기한부터 다시 확인할 때입니다"
    );
    expect(
      getBriefIssueBySlug("2026-08-kbrand-certification-first-round-rights-gap")?.title
    ).toBe(
      "2026년 8월 Hot Global TM Brief | K-브랜드 정부인증 1차 모집이 열렸습니다 — 참여요건이 '대상국에 기업 자신의 상표가 먼저 있을 것'입니다"
    );
    expect(getBriefIssueBySlug("2026-08-comparable-uk-mark-eu-use-cutoff")?.title).toBe(
      "2026년 8월 Hot Global TM Brief | comparable UK mark를 EU 사용으로 방어하던 경과 규정이 2026년 1월 1일로 끝났습니다"
    );
    expect(getBriefIssueBySlug("2026-08-kbrand-overseas-licensing-control")?.title).toBe(
      "2026년 8월 Hot Global TM Brief | K-브랜드 해외 라이선싱 지원, 신청 전에 계약보다 통제표를 먼저 만들 때입니다"
    );
    expect(getBriefIssueBySlug("2026-07-china-trademark-overhaul-2027-countdown")?.title).toBe(
      "2026년 7월 Hot Global TM Brief | 중국 상표법 전면 개정 통과, 2027년 1월 시행 전에 '보유한 등록의 질'을 재고조사할 때입니다"
    );
    expect(getBriefIssueBySlug("2026-06-short-brand-name-clearance")?.title).toBe(
      "2026년 6월 Hot Global TM Brief | VB·Swift·Caviar: 짧은 브랜드명일수록, 출시 전에 먼저 점검해야 하는 이유"
    );
    expect(getBriefIssueBySlug("2026-06-china-trademark-amendment-squatting-readiness")?.title).toBe(
      "2026년 6월 Hot Global TM Brief | 중국 상표법 개정 전, 중국 선점 대응 파이프라인을 점검할 때입니다"
    );
    expect(getBriefIssueBySlug("2026-05-k-beauty-counterfeit-platform-evidence")?.title).toBe(
      "2026년 5월 Hot Global TM Brief | K-뷰티가 해외 플랫폼에서 커질수록 정품 채널·권리·안전 증빙을 한 장으로 묶어야 합니다"
    );
    expect(getBriefIssueBySlug("2026-05-k-food-buldak-name-rights-structure")?.title).toBe(
      "2026년 5월 Hot Global TM Brief | 글로벌 히트 상품일수록 이름이 유행어가 되기 전에 국문·영문·확장 제품 권리 구조를 먼저 결정해야 합니다"
    );
    expect(getBriefIssueBySlug("2026-04-collab-brand-exit-control")?.title).toBe(
      "2026년 4월 Hot Global TM Brief | 성공한 협업 브랜드일수록 계약 종료 전에 권리 귀속·사용 주체·종료 후 회수 기준을 정리해 둬야 합니다"
    );
  });

  it("drops the route-decision brief from the archive", () => {
    expect(getBriefIssueBySlug("2026-04-filing-route-decision-framework")).toBeUndefined();
    expect(
      briefIssues.some((issue) => issue.slug === "2026-04-filing-route-decision-framework")
    ).toBe(false);
  });
});

describe("brief lane contract", () => {
  const allowedCadenceLabels = new Set(["주간 브리프", "월간 브리프"]);
  const liveGuidePaths = liveShellProducts.map((product) => buildProductPath(product));

  it("keeps slugs unique and date-prefixed to the publish month", () => {
    const seenSlugs = new Set<string>();

    for (const issue of briefIssues) {
      expect(seenSlugs.has(issue.slug)).toBe(false);
      seenSlugs.add(issue.slug);

      const slugMonth = issue.slug.slice(0, 7);
      expect(slugMonth).toMatch(/^\d{4}-\d{2}$/);
      expect(issue.publishedAt.slice(0, 7)).toBe(slugMonth);
    }
  });

  it("requires a valid publish date and an allowed cadence label", () => {
    for (const issue of briefIssues) {
      expect(Number.isNaN(new Date(issue.publishedAt).getTime())).toBe(false);
      expect(new Date(issue.publishedAt).getTime()).toBeLessThanOrEqual(Date.now());
      expect(allowedCadenceLabels.has(issue.cadenceLabel)).toBe(true);
    }
  });

  it("requires provenance tags and core copy on every issue", () => {
    for (const issue of briefIssues) {
      expect(issue.title.trim().length).toBeGreaterThan(0);
      expect(issue.summary.trim().length).toBeGreaterThan(0);
      expect(issue.jurisdictions.length).toBeGreaterThan(0);
      expect(issue.items.length).toBeGreaterThan(0);

      for (const item of issue.items) {
        expect(item.headline.trim().length).toBeGreaterThan(0);
        expect(item.whatChanged.trim().length).toBeGreaterThan(0);
        expect(item.whoShouldCare.trim().length).toBeGreaterThan(0);
        expect(item.whyItMatters.trim().length).toBeGreaterThan(0);
        expect(item.nextAction.trim().length).toBeGreaterThan(0);

        expect(item.relatedGuideLinks.length).toBeGreaterThan(0);

        for (const link of item.relatedGuideLinks) {
          expect(link.label.trim().length).toBeGreaterThan(0);
          expect(link.href.startsWith("/")).toBe(true);

          // briefs-lane.md가 "live guide 경로로만 연결한다"고 잠근 규칙을 실제로 강제한다.
          // 가이드 홈과 챕터·섹션 deep link를 모두 허용하되, 등록되지 않은 경로는 막는다.
          const matchesLiveGuide = liveGuidePaths.some(
            (guidePath) => link.href === guidePath || link.href.startsWith(`${guidePath}/`)
          );
          expect(matchesLiveGuide, `${issue.slug} → ${link.href}`).toBe(true);
        }
      }
    }
  });

  it("keeps body paragraphs as plain text because the brief renderer does not parse Markdown", () => {
    for (const issue of briefIssues) {
      for (const paragraph of issue.bodyParagraphs ?? []) {
        expect(paragraph, `${issue.slug} contains a Markdown link`).not.toMatch(
          /\[[^\]]+\]\(https?:\/\/[^)]+\)/
        );
      }
    }
  });

  // 기존 이슈들은 `UK`와 `United Kingdom`을 섞어 썼다. 발행 시점 태그는 그대로 두고(본문 소급
  // 수정 금지와 같은 이유), 발굴 하네스 도입 이후 이슈부터 관할 축 하나를 정규 어휘로 요구한다.
  // 나머지 주제 태그는 계속 자유다. 어휘 정본은 `discovery.ts`.
  //
  // 별칭 정규화(`getCanonicalJurisdictions`)가 아니라 literal 일치를 쓴다. 정규화를 게이트로 쓰면
  // 애초에 문제였던 `UK`·`EU`가 신규 이슈에서도 통과해 드리프트가 그대로 이어진다.
  it("requires a literal canonical jurisdiction tag on issues published after the discovery harness", () => {
    const discoveryStartAt = Date.parse(briefDiscoveryStartOn);

    for (const issue of briefIssues) {
      if (Date.parse(issue.publishedAt) < discoveryStartAt) {
        continue;
      }

      expect(
        hasCanonicalJurisdiction(issue.jurisdictions),
        `${issue.slug} has no literal canonical jurisdiction tag (aliases like UK/EU do not count)`
      ).toBe(true);
    }
  });

  it("points every superseded issue forward to a later issue that carries the correction", () => {
    for (const issue of briefIssues) {
      if (!issue.supersededBy) {
        continue;
      }

      const { slug, updatedAt, note } = issue.supersededBy;

      expect(slug, `${issue.slug} cannot supersede itself`).not.toBe(issue.slug);
      expect(note.trim().length).toBeGreaterThan(0);

      expect(Number.isNaN(new Date(updatedAt).getTime())).toBe(false);
      expect(new Date(updatedAt).getTime()).toBeLessThanOrEqual(Date.now());

      // 정정본은 아카이브에 실재해야 하고, 정정하는 쪽이 정정당하는 쪽보다 나중에 나와야 한다.
      const replacement = getBriefIssueBySlug(slug);
      expect(replacement, `${issue.slug} → missing ${slug}`).toBeDefined();
      expect(new Date(replacement!.publishedAt).getTime()).toBeGreaterThan(
        new Date(issue.publishedAt).getTime()
      );

      // 렌더 경로가 실제로 정정본을 풀어내는지까지 확인한다(UI/prerender가 같은 헬퍼를 쓴다).
      expect(resolveBriefCorrection(issue)?.replacement.slug).toBe(slug);
      expect(getBriefLastModified(issue)).toBe(updatedAt);
    }
  });

  it("reports publishedAt as the last-modified date for issues with no correction", () => {
    for (const issue of briefIssues) {
      if (issue.supersededBy) {
        continue;
      }

      expect(resolveBriefCorrection(issue)).toBeUndefined();
      expect(getBriefLastModified(issue)).toBe(issue.publishedAt);
    }
  });

  it("keeps the 2026-06 China issue pointing at its 2026-07 correction", () => {
    const supersededIssue = getBriefIssueBySlug(
      "2026-06-china-trademark-amendment-squatting-readiness"
    );

    expect(supersededIssue?.supersededBy?.slug).toBe(
      "2026-07-china-trademark-overhaul-2027-countdown"
    );
    // 개정 상표법 공포·시행 확정 사실이 정정 문구에 남아 있어야 한다.
    expect(supersededIssue?.supersededBy?.note).toContain("2027년 1월 1일");
  });

  it("keeps the 2026-07 K-brand certification issue pointing at its 2026-08 correction", () => {
    const supersededIssue = getBriefIssueBySlug("2026-07-kbrand-government-certification-mark");

    expect(supersededIssue?.supersededBy?.slug).toBe(
      "2026-08-kbrand-certification-first-round-rights-gap"
    );
    // 예고 단계였던 일정·대상국이 확정값으로 바뀐 사실이 정정 문구에 남아 있어야 한다.
    expect(supersededIssue?.supersededBy?.note).toContain("9월 11일");
    expect(supersededIssue?.supersededBy?.note).toContain("73개국");
  });

  // 20호는 "관보를 대조하지 않았다"는 유보를 본문에 적어 두고도 요약·헤드라인에서는 그 명제를
  // 단정했다. 정정호가 철회한 것이 **그 단정**이라는 사실이 문구에서 사라지면 정정이 무의미해지므로,
  // 무엇을 철회했는지(진행 중인 건)와 무엇이 적용범위를 정하는지(부칙)를 여기서 잠근다.
  // 정정의 정정이다. 22호는 1차 출처를 열지 못해 20호의 단정을 철회하기만 했고, 그러면서 20호의
  // 나머지 네 축을 "유효"로 재확인했다. 그 축 하나(제7장 온라인 침해 절차)가 관보 부칙 PRIMERO에서
  // 무너졌으므로 22호도 앞을 가리켜야 한다. 체인(20호 → 22호 → 23호)이 끊기면 검색으로 22호에
  // 도착한 독자가 그 재확인을 그대로 읽는다.
  it("keeps the transitional-scope correction pointing at the gazette-confirmed follow-up", () => {
    const correction = getBriefIssueBySlug("2026-09-mexico-lfppi-transitional-scope-correction");

    expect(correction?.supersededBy?.slug).toBe(
      "2026-09-mexico-lfppi-gazette-transitional-confirmation"
    );
    expect(correction?.supersededBy?.note).toContain("TERCERO");
    expect(correction?.supersededBy?.note).toContain("18개월");
  });

  it("keeps the 2026-09 Mexico regulations issue pointing at its transitional-scope correction", () => {
    const supersededIssue = getBriefIssueBySlug("2026-09-mexico-lfppi-regulations-in-force");

    expect(supersededIssue?.supersededBy?.slug).toBe(
      "2026-09-mexico-lfppi-transitional-scope-correction"
    );
    expect(supersededIssue?.supersededBy?.note).toContain("진행 중인");
    expect(supersededIssue?.supersededBy?.note).toContain("TRANSITORIOS");
    // 철회 범위가 번져 나가지 않도록, 그대로 남는 사실도 정정 문구가 붙들고 있어야 한다.
    expect(supersededIssue?.supersededBy?.note).toContain("발효일 7월 22일");
  });

  it("shapes every time-sensitive marker so the date arithmetic cannot drift", () => {
    for (const issue of briefIssues) {
      if (!issue.timeSensitive) {
        continue;
      }

      const { closesOn, label, note } = issue.timeSensitive;

      expect(label.trim().length, `${issue.slug} needs a label`).toBeGreaterThan(0);
      expect(note.trim().length, `${issue.slug} needs an after-note`).toBeGreaterThan(0);

      // publishedAt과 같은 UTC 자정 ISO 문자열이어야 만료 시각 계산(+24h -9h)이 성립한다.
      expect(closesOn, `${issue.slug} closesOn must be a UTC midnight instant`).toMatch(
        /^\d{4}-\d{2}-\d{2}T00:00:00\.000Z$/
      );
      expect(Number.isNaN(new Date(closesOn).getTime())).toBe(false);

      // 발행 시점에 이미 닫힌 시한을 선언하는 것은 저자 오류다 — 그런 소재는 애초에 쓰지 않는다.
      expect(
        new Date(closesOn).getTime(),
        `${issue.slug} closes before it was published`
      ).toBeGreaterThanOrEqual(new Date(issue.publishedAt).getTime());
    }
  });

  it("keeps the closing day open and flips at midnight KST, not midnight UTC", () => {
    const issue = getBriefIssueBySlug("2026-08-kbrand-certification-first-round-rights-gap");

    expect(issue?.timeSensitive?.closesOn).toBe("2026-09-11T00:00:00.000Z");

    // 마감 당일은 끝까지 열려 있다. 18:00 KST(= 09:00 UTC)는 `now > closesOn` 식의 UTC 비교로
    // 바꾸면 곧바로 "지났다"가 되는 지점이라, 이 단정이 그 회귀를 직접 막는다.
    expect(resolveBriefExpiry(issue!, new Date("2026-09-11T09:00:00.000Z"))).toBeUndefined();
    expect(resolveBriefExpiry(issue!, new Date("2026-09-11T14:59:59.999Z"))).toBeUndefined();

    // 다음 날 0시 KST(= 전날 15:00 UTC)부터 만료다.
    expect(resolveBriefExpiry(issue!, new Date("2026-09-11T15:00:00.000Z"))?.label).toBe(
      "K-브랜드 정부인증제도 1차 참여기업 모집"
    );
  });

  it("leaves issues without a window untouched and never moves last-modified", () => {
    for (const issue of briefIssues) {
      if (!issue.timeSensitive) {
        expect(resolveBriefExpiry(issue, new Date("2099-01-01T00:00:00.000Z"))).toBeUndefined();
        continue;
      }

      // 시한이 지나도 문서가 수정된 것은 아니다. lastModified는 발행일 또는 정정 기록일에 머문다.
      expect(getBriefLastModified(issue)).toBe(issue.supersededBy?.updatedAt ?? issue.publishedAt);
    }
  });

  it("keeps the archive sorted newest-first with unique publish dates", () => {
    const publishDays = briefIssues.map((issue) => issue.publishedAt.slice(0, 10));
    expect(new Set(publishDays).size).toBe(publishDays.length);

    const timestamps = briefIssues.map((issue) => new Date(issue.publishedAt).getTime());
    const sortedDesc = [...timestamps].sort((left, right) => right - left);
    expect(timestamps).toEqual(sortedDesc);
  });
});
