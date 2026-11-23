export const NAIVE_APPLICATION_EXPLAIN = {
  lead: [
    "I built this while choosing master's programmes. A rank sat in one hand. Labs, industry, city, and fees sat in the other. I wanted one scale I could drag and look at.",
    "The page uses Multiple Criteria Analysis to give master's programmes one composite score. I learned it in Multiple Criteria and Risk Management, a Year 3 course. Below I only cover two things: how the weights add, and how a rank becomes a ranking score.",
  ],
  sections: [
    {
      id: "weights",
      title: "How the weights add",
      paragraphs: [
        "The top-level items are overall ranking, lab resources, industry links, environment, and tuition. The number on each slider is its share of the composite score.",
        "The composite is a sum. Weight you do not use is not given to the other items. One item contributes:",
      ],
      formula: "score × (slider ÷ 100)",
      after: [
        "The five sliders cannot exceed 100. The unused stretch stays empty and is not added into the composite. If an item has no number, it is skipped, and its weight is not given to the others.",
        "Inside overall ranking there are sliders for QS, THE, and U.S. News. After you pick a subject, a QS subject slider is added. These only remix inside overall ranking: the slider numbers are summed, then each is divided by that sum, so together they are exactly 100% of overall ranking. A ranking the school does not have is left out of that mix. The rest are split again on their own numbers.",
        "Buttons for state-owned firms, energy, big internet companies, and foreign firms only change those three ranking sliders. They do not add a separate employment score. If you drag QS, THE, or U.S. News yourself, those four buttons clear.",
        "Inside lab resources, research setting and staff–student ratio always add to 100. Move one, and the other takes the remainder.",
        "Environment needs a location type first. A match is 100. A miss is 40. No location label is skipped. Tuition needs a maximum fee. If the published fee is at or below that maximum, the score is (maximum − fee) ÷ maximum × 100. If it is above, the score is 0. No published fee is skipped. The fee is the lowest published band StudyPath read from the school page. It is not housing, and it is not a year of living costs.",
      ],
    },
    {
      id: "rank-score",
      title: "How a rank becomes a score",
      paragraphs: [
        "The old curve was smooth, so rank 30 and rank 50 barely differed. Public talent and hukou texts do not use rank that way. They switch treatment at a few fixed lines, and they do not split schools inside the same band.",
        "This page uses steps. Inside one line the score moves by about 6 points on a 100-point scale. Crossing a line drops a band, by about 12 points or more. Rank 1 is 100. Rank 1000 and after is 0.",
      ],
      table: {
        headers: ["Rank", "Lines still in force", "Score in this band"],
        rows: [
          ["1", "50, 100, 150, 200, 500", "100"],
          ["50", "same", "93.8"],
          ["51", "100, 150, 200, 500", "81.3"],
          ["100", "same", "75.0"],
          ["101", "150, 200, 500", "62.5"],
          ["150", "same", "56.3"],
          ["151", "200, 500", "43.8"],
          ["200", "same", "37.5"],
          ["201", "500", "25.0"],
          ["500", "same", "18.8"],
          ["501", "none", "6.3"],
          ["1000 and after", "none", "0"],
        ],
      },
      after: [
        "Between 50 and 100 the score falls from 81.3 to 75.0. Ranks 10 and 30 are still inside the top-50 band, at about 98.9 and 96.3. They have no step of their own.",
        "QS, THE, and U.S. News each run this table on their own rank, then mix by the weights inside overall ranking. If a subject is selected, the QS subject rank uses the same table and that subject's own index. The documents below name overall university rank, not subject rank.",
      ],
    },
    {
      id: "lines",
      title: "Where the lines come from",
      paragraphs: [
        "Each line matches a public text that names a rank and, because of that rank, changes treatment. Inside one line, the text treats schools as one band.",
      ],
      sources: [
        {
          lead: "50, and 51–100 as one band.",
          body: "Shanghai Human Resources and Social Security Bureau, 8 June 2022, special support for returning talent during the return to work: people from world top-50 universities can apply for Shanghai hukou after taking a full-time post. Ranks 51–100 can apply after six months of social insurance, and the contribution-base rule is lifted. THE, U.S. News, QS, and ShanghaiRanking are named, against the list in the application system. The text ran until June 2023. It is not the current Shanghai hukou rule. It is the official source that splits the top 50 from 51–100 and treats 51–100 as one band.",
          href: "https://rsj.sh.gov.cn/tsj_17090/20220608/t0035_1407350.html",
          label: "Shanghai HRSS",
        },
        {
          lead: "100.",
          body: "Lianyungang SASAC, 2026 municipal state-owned enterprise hiring: overseas universities means the QS 2025 world top 100, for graduating master's and doctoral students. Rank 100 is inside that qualification. Rank 101 is not.",
          href: "http://gzw.lyg.gov.cn/lygsrmzfgyzcjdglwyh/tzgg/content/1ab79f2f-d42c-434f-8186-b17562f0135b.html",
          label: "Lianyungang SASAC",
        },
        {
          lead: "150.",
          body: "Nanshan Human Resources Bureau, Shenzhen, public reply of 28 April 2025: the new-arrival household subsidy needs any one of QS, THE, ShanghaiRanking, or U.S. News in the top 150, or a Ministry of Education Double First-Class university or discipline.",
          href: "https://www.szns.gov.cn/hdjlpt/detail?pid=3146874",
          label: "Nanshan government site",
        },
        {
          lead: "200.",
          body: "Fuzhou Human Resources and Social Security Bureau, notice of 24 February 2026: overseas universities in the ARWU, QS, or THE top 200 receive a higher landing grant for master's and bachelor's graduates than other overseas universities. Inside the top 200 the amount is not split by a finer rank.",
          href: "https://www.fuzhou.gov.cn/zwgk/tzgg/202603/t20260303_5290788.htm",
          label: "Fuzhou Municipal Government",
        },
        {
          lead: "500.",
          body: "Two texts still in force both treat the top 500 as one band. Shanghai Talent Bureau rules on hukou for returned students (Hu Talent Regulation [2025] No. 3, from 1 December 2025) define a high-level overseas university as THE, U.S. News, QS, or ShanghaiRanking world top 500, on the list confirmed by the bureau. The current rule has no top-50 or 51–100 split. Haidian's 2026 youth talent residence guide defines an overseas university as the latest QS, THE, or U.S. News top 500.",
          links: [
            {
              href: "https://service.shanghai.gov.cn/XingZhengWenDangKuJyh/XZGFDetails.aspx?docid=251211153125AXa5k6Rx23GCtI2Tuh4",
              label: "Shanghai document store",
            },
            {
              href: "https://www.pd-italent.com/Article/202512/202512020003.shtml",
              label: "Pudong talent reprint of the rule",
            },
            {
              href: "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/gzjzhzh/hdq/202609/P020260918561859215429.pdf",
              label: "Haidian guide",
            },
          ],
        },
      ],
      after: [
        "ShanghaiRanking appears in the Shanghai, Nanshan, and Fuzhou texts. This page has no ShanghaiRanking numbers, so ShanghaiRanking is left out of the score. Nanshan and Fuzhou also use the Double First-Class list. That is a named set of schools, not a cut on a world ranking, so this page does not turn it into a score.",
      ],
    },
    {
      id: "not-written",
      title: "Cuts that were not written in",
      paragraphs: [
        "In those government and university hiring texts I did not find a notice that treats world top 10, or world top 30, as its own benefit. I also did not find an official method that changes the cut lines by the country of the school. The same top 100 is the same number for a US school and a UK school.",
        "U.S. News Best Graduate Schools is ranked by field. It is not a world top-30 gate. This page does not cut US schools at 30 and other countries on another set. Ranks 10 and 30 stay in the top-50 band. Only the order on the league table itself is kept. No extra step is added.",
      ],
    },
  ],
};
