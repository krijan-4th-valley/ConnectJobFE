export const mockJobFairs = () => {
  return [
    {
      id: "1",
      title:
        "【国内留学生向け】Work in Kanagawa Online Fair/外国人留学生向けWEB合同会社説明会",
      link: `/search-job-fair?fair_id=1`,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/feature/kanagawa_online_fair_top.png`,
    },
    {
      id: "2",
      title: "【国内外国人留学生向け】Connect Job Japan 2023 Summer",
      link: `/search-job-fair?fair_id=2`,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/feature/kanagawa_top_only.png`,
    },
    {
      id: "3",
      title:
        "【国内留学生向け】Work in Kanagawa Online Fair/外国人留学生向けWEB合同会社説明会",
      link: `/search-job-fair?fair_id=3`,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/feature/kanagawa_top_only.png`,
    },
    {
      id: "4",
      title: "【国内外国人留学生向け】Connect Job Japan 2023 Summer",
      link: `/search-job-fair?fair_id=4`,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/feature/kanagawa_top_only.png`,
    },
  ];
};
