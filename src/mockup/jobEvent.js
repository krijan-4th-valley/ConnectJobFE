import { useTranslation } from "react-i18next";

export function getContentData(type) {
  const { t } = useTranslation();
  switch (type) {
    case "mockJobEvents":
      return {
        event: [
          {
            id: "1",
            link: `/search-job?parent_id=4`,
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.event_jobs.event1.title"
            ),
            content: t(
              "junior_fresher.foreignStudentLivingAbroadContent.event_jobs.event1.content"
            ),
            event_type: "fair-list",
            header: "Job fair",
            subHeader: "合同企業選考会",
          },
          {
            id: "2",
            link: `/search-job?parent_id=1`,
            jobLink: `/search-job?parent_id=3`,
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.event_jobs.event2.title"
            ),
            content: t(
              "junior_fresher.foreignStudentLivingAbroadContent.event_jobs.event2.content"
            ),
            event_type: "selection-event",
            header: "Selection Event",
            subHeader: "企業選考会",
          },
          {
            id: "5",
            link: `/search-job?parent_id=4`,
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.event_jobs.event3.title"
            ),
            content: t(
              "junior_fresher.foreignStudentLivingAbroadContent.event_jobs.event3.content"
            ),
            event_type: "casual-event-list",
            header: "Casual event",
            subHeader: "特別イベント",
          },
        ],
      };
    case "mockJobEventsInternationalStudyingJapan":
      return {
        event: [
          {
            id: "1",
            link: `/search-job?parent_id=4`,
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.event_jobs.event1.title"
            ),
            content: t(
              "junior_fresher.foreignStudentLivingInJapan.event_jobs.event1.content"
            ),
            event_type: "fair-list",
            headerISJ: "Job fair",
            subHeaderISJ:
              "留学生を積極的に採用する複数の企業の説明会に参加できます。",
          },
          {
            id: "2",
            link: `/search-job?parent_id=1`,
            jobLink: `/search-job?parent_id=3`,
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.event_jobs.event2.title"
            ),
            content: t(
              "junior_fresher.foreignStudentLivingInJapan.event_jobs.event2.content"
            ),
            event_type: "selection-event",
            headerISJ: "Company Event",
            subHeaderISJ:
              "企業別の選考会や説明会、インターンシップイベントはこちら！",
          },
          {
            id: "3",
            link: `/search-job?parent_id=4`,
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.event_jobs.event3.title"
            ),
            content: t(
              "junior_fresher.foreignStudentLivingInJapan.event_jobs.event3.content"
            ),
            event_type: "casual-event-list",
            headerISJ: "Casual event",
            subHeaderISJ:
              "面接対策や業界研究など、様々なコンテンツ別Webinarの他、就活に役立つイベント情報はこちら！",
          },
        ],
      };
    case "jobEventsJapaneseSpeaker":
      return {
        event: [
          {
            id: "1",
            link: `/search-job?parent_id=4`,
            // image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/our_feature/carousel.png`,
            title: "【合同イベント】企業説明会・選考会",
            // title: "合同企業選考会に\n参加しよう",
            content:
              "海外大生を積極採用している企業の合同説明会（セミナー）や合同選考会（面接）、複数企業が登壇するトークセッション、座談会への応募はこちら",
            event_type: "fair-list",
            headerISJ: "Job fair",
            subHeaderISJ:
              "留学生を積極的に採用する複数の企業の説明会に参加できます。",
          },
          {
            id: "2",
            link: `/search-job?parent_id=1`,
            // image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/our_feature/carousel_1.png`,
            title: "【企業別】説明会・選考会、求人情報",
            content:
              "海外大生を積極採用している企業の個別選考会・説明会（セミナー）への応募はこちら",
            // event_type: "/search-job/job-list&jp-native",
            event_type: "job-list",
            headerISJ: "Plaacement Job",
            subHeaderISJ:
              "企業別の選考会や説明会、インターンシップイベントはこちら！",
          },
          {
            id: "3",
            link: `/search-job?parent_id=1`,
            // image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/our_feature/carousel_1.png`,
            title: "キャリアカウンセリング・ウェビナー、カジュアルイベント",
            content:
              "Connect Jobコンサルタントとの個別キャリアカウンセリング（就活相談・面接対策等）、Connect Job主催のカジュアルイベントや就活準備&対策ウェビナーはこちら",
            event_type: "casual-event-list",
            headerISJ: "Casual event",
            subHeaderISJ:
              "企業別の選考会や説明会、インターンシップイベントはこちら！",
          },
        ],
      };
    case "MidCareerCategory":
      return {
        event: [
          {
            id: "1",
            title: t("business_pos"),
            // text1: t("explore_now"),
            content: t(
              "mid_career_type.mid_career.job_categories.business.paragraphText"
            ),
            link: "search-job/mid-career-business?page=1",
            event_type: "mid-career-business?page=1",
            header: "Mid Career",
            subHeader: "",
          },
          {
            id: "2",
            title: t("engineer_pos"),
            text1: t("explore_now"),
            content: t(
              "mid_career_type.mid_career.job_categories.engineer.paragraphText"
            ),
            link: "/search-job/mid-career-engineer",
            event_type: "mid-career-engineer?page=1",
            header: "Mid Career",
            subHeader: "",
          },
        ],
      };
    case "MidCareerHighClassCategory":
      return {
        event: [
          {
            id: "1",
            title: t("business_pos"),
            // text1: t("explore_now"),
            content: t(
              "mid_career_type.mid_career.job_categories.business.paragraphText"
            ),
            link: "search-job/mid-career-business?page=1",
            event_type: "mid-career-business?page=1",
            header: "Mid-Career",
            subHeader: "",
          },
          {
            id: "2",
            title: t("engineer_pos"),
            text1: t("explore_now"),
            content: t(
              "mid_career_type.mid_career.job_categories.engineer.paragraphText"
            ),
            link: "/search-job/mid-career-engineer",
            event_type: "mid-career-engineer?page=1",
            header: "Mid-Career High Class",
            subHeader: "",
          },
        ],
      };
    case "ForeignStudentLivingAbroadContent":
      return {
        topContent: {
          title: t(
            "junior_fresher.foreignStudentLivingAbroadContent.topContent.title"
          ),
          image: t(
            "junior_fresher.foreignStudentLivingAbroadContent.topContent.image"
          ),
          content: t(
            "junior_fresher.foreignStudentLivingAbroadContent.topContent.content"
          ),
        },
        testimonialsData: [
          {
            personalData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial1.personalData"
            ),
            testimonials: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial1.testimonials"
            ),
            position: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial1.position"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial1.image"
            ),
          },
          {
            personalData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial2.personalData"
            ),
            testimonials: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial2.testimonials"
            ),
            position: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial2.position"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial2.image"
            ),
          },
          {
            personalData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial3.personalData"
            ),
            testimonials: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial3.testimonials"
            ),
            position: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial3.position"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial3.image"
            ),
          },
          {
            personalData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial4.personalData"
            ),
            testimonials: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial4.testimonials"
            ),
            position: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial4.position"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.testimonialsData.testimonial4.image"
            ),
          },
        ],
        servicesData: [
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.servicesData.service1.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.servicesData.service1.description"
            ),
            images: t(
              "junior_fresher.foreignStudentLivingAbroadContent.servicesData.service1.images"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.servicesData.service2.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.servicesData.service2.description"
            ),
            images: t(
              "junior_fresher.foreignStudentLivingAbroadContent.servicesData.service2.images"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.servicesData.service3.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.servicesData.service3.description"
            ),
            images: t(
              "junior_fresher.foreignStudentLivingAbroadContent.servicesData.service3.images"
            ),
          },
        ],
        faq: [
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq1.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq1.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq2.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq2.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq3.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq3.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq4.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq4.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq5.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq5.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq6.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq6.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq7.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.faq.faq7.description"
            ),
          },
        ],
        applySteps: [
          {
            applyData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply1.applyData"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply1.image"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply1.description"
            ),
          },
          {
            applyData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply2.applyData"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply2.image"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply2.description"
            ),
          },
          {
            applyData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply3.applyData"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply3.image"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply3.description"
            ),
          },
        ],
      };
    case "ForeignStudentInJapan":
      return {
        topContent: {
          title: t(
            "junior_fresher.foreignStudentLivingInJapan.topContent.title"
          ),
          image: t(
            "junior_fresher.foreignStudentLivingInJapan.topContent.image"
          ),
          content: t(
            "junior_fresher.foreignStudentLivingInJapan.topContent.content"
          ),
        },
        testimonialsData: [
          {
            personalData: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial1.personalData"
            ),
            testimonials: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial1.testimonials"
            ),
            position: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial1.position"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial1.image"
            ),
          },
          {
            personalData: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial2.personalData"
            ),
            testimonials: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial2.testimonials"
            ),
            position: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial2.position"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial2.image"
            ),
          },
          {
            personalData: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial3.personalData"
            ),
            testimonials: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial3.testimonials"
            ),
            position: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial3.position"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingInJapan.testimonialsData.testimonial3.image"
            ),
          },
        ],
        servicesData: [
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.servicesData.service1.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.servicesData.service1.description"
            ),
            images: t(
              "junior_fresher.foreignStudentLivingInJapan.servicesData.service1.images"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.servicesData.service2.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.servicesData.service2.description"
            ),
            images: t(
              "junior_fresher.foreignStudentLivingInJapan.servicesData.service2.images"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.servicesData.service3.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.servicesData.service3.description"
            ),
            images: t(
              "junior_fresher.foreignStudentLivingInJapan.servicesData.service3.images"
            ),
          },
        ],
        faq: [
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq1.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq1.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq2.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq2.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq3.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq3.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq4.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq4.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq5.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq5.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq6.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq6.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq7.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq7.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq8.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq8.description"
            ),
          },
          {
            title: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq9.title"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingInJapan.faq.faq9.description"
            ),
          },
        ],
        applySteps: [
          {
            applyData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply1.applyData"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply1.image"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply1.description"
            ),
          },
          {
            applyData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply2.applyData"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply2.image"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply2.description"
            ),
          },
          {
            applyData: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply3.applyData"
            ),
            image: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply3.image"
            ),
            description: t(
              "junior_fresher.foreignStudentLivingAbroadContent.applySteps.apply3.description"
            ),
          },
        ],
      };
    case "JapaneseSpeakerContent":
      return {
        topContent: {
          title: "海外大生のための就活プラットフォーム",
          image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/job_event_1.png`,
          content:
            "Connect Jobでは、海外大生を対象とした企業選考会 / セミナーなどの就活イベントを多数開催しています。海外大生限定の特別選考フロー、面接対策セミナー、個別キャリアカウンセリングを活用して就活を進めよう！",
        },
        testimonialsData: [
          {
            personalData: "総合商社内定 /n イギリス正規留学 /n 経済・経営専攻",
            testimonials:
              "ネットでの情報収集以外に、直接プロから話を聞くという意味で、Connect Jobが役立ちました。企業研究が進んでいなくても気軽に面接対策セミナーや企業との座談会に参加できてよかったです。",
            position: "",
            image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/testimonials/profile1.png`,
          },
          {
            personalData:
              "外資コンサルティング業界内定 /n アメリカ正規留学 /n 経済学専攻",
            testimonials:
              "人物面接・ケース面接対策やES免除の選考がありとても役立ちました。自分の考えを言語化して端的に伝えることに苦労しましたが、Connect Jobのコンサルタントにアウトプットし、指摘されたところを改善することで克服できました。",
            position: "",
            image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/testimonials/profile3.png`,
          },
          {
            personalData:
              "デベロッパー業界内定 /n アメリカ正規留学 /n 社会学専攻",
            testimonials:
              "就活開始から長期間に渡り、個々にサポートいただき助かりました。満足のいく結果が出たのも、Connect Jobの役立つ面接対策、昨年実際に選考を受けた方からのアドバイス情報などがあったからだと思います。本当にありがとうございました。",
            position: "",
            image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/testimonials/profile6.png`,
          },
          {
            personalData: "外資・製薬業界内定 /n イギリス正規留学 /n 薬学専攻",
            testimonials:
              "大学1年の時から、キャリアカウンセリングをしていただき、お世話になりました。Connect Jobさんは留学生に理解があり、選考中のサポートはもちろん、質問がある際にはフランクに伺えて心強かったです。",
            position: "",
            image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/testimonials/profile4.png`,
          },
          {
            personalData:
              "国際協力・開発業界内定 /n イギリス正規留学 /n 開発学専攻",
            testimonials:
              "面接対策を重ねることで、ポイントを抑えながら面接にも慣れていくことができました。何度も練習させていただき、ありがとうございました。",
            position: "",
            image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/testimonials/profile5.png`,
          },
          {
            personalData: "旅行業界内定 /n マレーシア正規留学 /n メディア専攻",

            testimonials:
              "就活の方向性を模索しながら、業界を絞らず就活をしていた中で、たくさん相談に乗っていただきありがとうございました。コンサルタントの方から企業を紹介いただけたことで、一歩踏み出す勇気をいただきました。後輩たちにもぜひ紹介させてください！",
            position: "",
            image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/testimonials/profile3.png`,
          },
        ],
        servicesData: [
          {
            title: "内定獲得に向けたフルサポート",
            description:
              "面接対策や応募企業の相談など、就活事情に詳しいConnect Jobのコンサルタントがサポートします。選考中の質問も気軽に相談ください。",
            images: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/service/consult.png`,
          },
          {
            title: "海外大生向け特別選考フロー",
            description:
              "ES / webテスト免除など、海外大生限定の特別フローで企業の選考を受けられます。学業と両立しながら上手に就活を進めましょう！",
            images: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/service/share.png`,
          },
          {
            title: "海外大生向けキャリアイベント",
            description:
              "OBOG訪問の機会が少なくても安心。海外大卒/海外で活躍する社員との座談会や、海外大生同士の交流イベントを開催しています。",
            images: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/service/multi_lingual.png`,
          },
        ],
        faq: [
          {
            title: "イベント・選考に参加するにはどうしたらよいですか？",
            description:
              "\n 各ページから応募（Apply）ください。詳しい参加方法はページをご覧ください。",
          },
          {
            title: "参加するために履歴書は必要ですか？",
            description:
              "\n キャリアカウンセリング、ウェビナーなどのカジュアルイベントは履歴書不要です。選考会や面接に進む際には履歴書の提出が必要となります。<a style=' color: red' target='_blank' href='https://support.connectiu.com/hc/en-us/articles/360046020611-How-to-create-Japanese-CV-' >履歴書のフォーマットはこちら</a>からダウンロードいただけます。",
          },
          {
            title: "参加するために費用はかかりますか？",
            description: "\nすべてのサービスは無料で利用いただけます。",
          },
          {
            title: "特別選考フローとはなんですか？",
            description:
              "\n 通常の国内選考とはことなる、海外大生限定の選考フローです 一部の選考において、ES/webテストの免除、面接のスキップが可能です。",
          },
          {
            title:
              "Connect Jobを通じて選考を受けるとどんなメリットがありますか？",
            description:
              "\n 海外大生向けの特別選考フローで選考を受けられるほか、Connect Jobコンサルタントによるキャリアカウンセリングが受けられます。就活の進め方、選考途中の疑問を気軽に相談いただけます。",
          },
          {
            title: "いつから就職活動を始めたらいいですか？",
            description:
              "\n 通例では卒業の1年前の秋に多くの選考会が実施されます。秋は学業との両立で忙しい時期でもあるため、夏までに履歴書作成や情報収集を進めておくとスムーズです。",
          },
          {
            title: "キャリアカウンセリングではどのようなことをしますか？",
            description:
              "\n 企業との面接ではなく、Connect Jobのコンサルタントによるカウンセリングです。希望の仕事やキャリア、経歴・バックグラウンドをお伺いし、コンサルタントが適切な企業や求人、イベントをご紹介します。履歴書・ESの添削や面接対策もおこなっています。",
          },
          {
            title:
              "既に他サービスで企業にアプライしてしまいましたが、利用できますか？",
            description:
              "\n スムーズに選考に進んでいただくための最善のルートをご案内します。 一度キャリアカウンセリングでご相談ください。",
          },
          {
            title: "低学年でも参加できるイベントはありますか？",
            description:
              "\n 説明会、座談会（社員との交流）、Mixer（海外大生交流会）等、低学年でも参加できるイベントは複数あります。早期から情報収集をすることで効率的に就活を進めることができるため、ぜひご活用ください。",
          },
          {
            title: "インターンの募集はありますか？",
            description:
              "\n 通例では、秋に翌年夏のインターンシップの募集が出るケースが多いです。企業によって、インターン時期の数か月前に募集するケースもあります。また、Connect Jobを運営しているフォースバレー・コンシェルジュ(株)でも例年インターン生の受け入れを行っています。興味がある方は気軽に<a style='color: red' target='_blank' href='https://support.connectiu.com/hc/ja/requests/new'>お問い合わせ</a>ください。",
          },
          {
            title: "キャリアカウンセリングはどのように予約したら良いですか？",
            description:
              "\n <a style='color: red' target='_blank' href='https://job.connectiu.com/job-detail/5181?&status=promotion'>こちら</a>からお申込みいただけます。</span>",
          },
        ],
        applySteps: [
          {
            applyData: t(
              "junior_fresher.japaneseSpeaker.applySteps.apply1.applyData"
            ),
            image: t("junior_fresher.japaneseSpeaker.applySteps.apply1.image"),
            description: t(
              "junior_fresher.japaneseSpeaker.applySteps.apply1.description"
            ),
          },
          {
            applyData: t(
              "junior_fresher.japaneseSpeaker.applySteps.apply2.applyData"
            ),
            image: t("junior_fresher.japaneseSpeaker.applySteps.apply2.image"),
            description: t(
              "junior_fresher.japaneseSpeaker.applySteps.apply2.description"
            ),
          },
          {
            applyData: t(
              "junior_fresher.japaneseSpeaker.applySteps.apply3.applyData"
            ),
            image: t("junior_fresher.japaneseSpeaker.applySteps.apply3.image"),
            description: t(
              "junior_fresher.japaneseSpeaker.applySteps.apply3.description"
            ),
          },
        ],
      };
    case "MidCareer":
      return {
        topContent: {
          title: t("mid_career_type.mid_career.topContent.title"),
          image: t("mid_career_type.mid_career.topContent.image"),
          content: t("mid_career_type.mid_career.topContent.content"),
          subtitle: t("mid_career_type.mid_career.topContent.subtitle"),
        },
        testimonialsData: [
          {
            personalData: t(
              "mid_career_type.mid_career.testimonialsData.testimonial1.personalData"
            ),
            testimonials: t(
              "mid_career_type.mid_career.testimonialsData.testimonial1.testimonials"
            ),
            position: t(
              "mid_career_type.mid_career.testimonialsData.testimonial1.position"
            ),
            image: t(
              "mid_career_type.mid_career.testimonialsData.testimonial1.image"
            ),
          },
          {
            personalData: t(
              "mid_career_type.mid_career.testimonialsData.testimonial2.personalData"
            ),
            testimonials: t(
              "mid_career_type.mid_career.testimonialsData.testimonial2.testimonials"
            ),
            position: t(
              "mid_career_type.mid_career.testimonialsData.testimonial2.position"
            ),
            image: t(
              "mid_career_type.mid_career.testimonialsData.testimonial2.image"
            ),
          },
          {
            personalData: t(
              "mid_career_type.mid_career.testimonialsData.testimonial3.personalData"
            ),
            testimonials: t(
              "mid_career_type.mid_career.testimonialsData.testimonial3.testimonials"
            ),
            position: t(
              "mid_career_type.mid_career.testimonialsData.testimonial3.position"
            ),
            image: t(
              "mid_career_type.mid_career.testimonialsData.testimonial3.image"
            ),
          },
        ],
        servicesData: [
          {
            title: t("mid_career_type.mid_career.servicesData.service1.title"),
            description: t(
              "mid_career_type.mid_career.servicesData.service1.description"
            ),
            images: t(
              "mid_career_type.mid_career.servicesData.service1.images"
            ),
          },
          {
            title: t("mid_career_type.mid_career.servicesData.service2.title"),
            description: t(
              "mid_career_type.mid_career.servicesData.service2.description"
            ),
            images: t(
              "mid_career_type.mid_career.servicesData.service2.images"
            ),
          },
          {
            title: t("mid_career_type.mid_career.servicesData.service3.title"),
            description: t(
              "mid_career_type.mid_career.servicesData.service3.description"
            ),
            images: t(
              "mid_career_type.mid_career.servicesData.service3.images"
            ),
          },
        ],
        faq: [
          {
            title: t("mid_career_type.mid_career.faq.faq1.title"),
            description: t("mid_career_type.mid_career.faq.faq1.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq2.title"),
            description: t("mid_career_type.mid_career.faq.faq2.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq3.title"),
            description: t("mid_career_type.mid_career.faq.faq3.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq4.title"),
            description: t("mid_career_type.mid_career.faq.faq4.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq5.title"),
            description: t("mid_career_type.mid_career.faq.faq5.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq6.title"),
            description: t("mid_career_type.mid_career.faq.faq6.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq7.title"),
            description: t("mid_career_type.mid_career.faq.faq7.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq8.title"),
            description: t("mid_career_type.mid_career.faq.faq8.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq9.title"),
            description: t("mid_career_type.mid_career.faq.faq9.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq10.title"),
            description: t("mid_career_type.mid_career.faq.faq10.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq11.title"),
            description: t("mid_career_type.mid_career.faq.faq11.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq12.title"),
            description: t("mid_career_type.mid_career.faq.faq12.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq13.title"),
            description: t("mid_career_type.mid_career.faq.faq13.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq14.title"),
            description: t("mid_career_type.mid_career.faq.faq14.description"),
          },
        ],
        applySteps: [
          {
            applyData: t(
              "mid_career_type.mid_career.applySteps.apply1.applyData"
            ),
            image: t("mid_career_type.mid_career.applySteps.apply1.image"),
            description: t(
              "mid_career_type.mid_career.applySteps.apply1.description"
            ),
          },
          {
            applyData: t(
              "mid_career_type.mid_career.applySteps.apply2.applyData"
            ),
            image: t("mid_career_type.mid_career.applySteps.apply2.image"),
            description: t(
              "mid_career_type.mid_career.applySteps.apply2.description"
            ),
          },
          {
            applyData: t(
              "mid_career_type.mid_career.applySteps.apply3.applyData"
            ),
            image: t("mid_career_type.mid_career.applySteps.apply3.image"),
            description: t(
              "mid_career_type.mid_career.applySteps.apply3.description"
            ),
          },
        ],
      };
    case "MidCareerHighClass":
      return {
        topContent: {
          title: t("mid_career_type.mid_career_high_class.topContent.title"),
          image: t("mid_career_type.mid_career_high_class.topContent.image"),
          content: t(
            "mid_career_type.mid_career_high_class.topContent.content"
          ),
          subtitle: t(
            "mid_career_type.mid_career_high_class.topContent.subtitle"
          ),
        },
        testimonialsData: [
          {
            personalData: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial1.personalData"
            ),
            testimonials: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial1.testimonials"
            ),
            position: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial1.position"
            ),
            image: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial1.image"
            ),
          },
          {
            personalData: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial2.personalData"
            ),
            testimonials: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial2.testimonials"
            ),
            position: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial2.position"
            ),
            image: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial2.image"
            ),
          },
          {
            personalData: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial3.personalData"
            ),
            testimonials: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial3.testimonials"
            ),
            position: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial3.position"
            ),
            image: t(
              "mid_career_type.mid_career_high_class.testimonialsData.testimonial3.image"
            ),
          },
        ],
        servicesData: [
          {
            title: t(
              "mid_career_type.mid_career_high_class.servicesData.service1.title"
            ),
            description: t(
              "mid_career_type.mid_career_high_class.servicesData.service1.description"
            ),
            images: t(
              "mid_career_type.mid_career_high_class.servicesData.service1.images"
            ),
          },
          {
            title: t(
              "mid_career_type.mid_career_high_class.servicesData.service2.title"
            ),
            description: t(
              "mid_career_type.mid_career_high_class.servicesData.service2.description"
            ),
            images: t(
              "mid_career_type.mid_career_high_class.servicesData.service2.images"
            ),
          },
          {
            title: t(
              "mid_career_type.mid_career_high_class.servicesData.service3.title"
            ),
            description: t(
              "mid_career_type.mid_career_high_class.servicesData.service3.description"
            ),
            images: t(
              "mid_career_type.mid_career_high_class.servicesData.service3.images"
            ),
          },
        ],
        faq: [
          {
            title: t("mid_career_type.mid_career.faq.faq1.title"),
            description: t("mid_career_type.mid_career.faq.faq1.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq2.title"),
            description: t("mid_career_type.mid_career.faq.faq2.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq3.title"),
            description: t("mid_career_type.mid_career.faq.faq3.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq4.title"),
            description: t("mid_career_type.mid_career.faq.faq4.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq5.title"),
            description: t("mid_career_type.mid_career.faq.faq5.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq6.title"),
            description: t("mid_career_type.mid_career.faq.faq6.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq7.title"),
            description: t("mid_career_type.mid_career.faq.faq7.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq8.title"),
            description: t("mid_career_type.mid_career.faq.faq8.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq9.title"),
            description: t("mid_career_type.mid_career.faq.faq9.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq10.title"),
            description: t("mid_career_type.mid_career.faq.faq10.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq11.title"),
            description: t("mid_career_type.mid_career.faq.faq11.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq12.title"),
            description: t("mid_career_type.mid_career.faq.faq12.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq13.title"),
            description: t("mid_career_type.mid_career.faq.faq13.description"),
          },
          {
            title: t("mid_career_type.mid_career.faq.faq14.title"),
            description: t("mid_career_type.mid_career.faq.faq14.description"),
          },
        ],
        applySteps: [
          {
            applyData: t(
              "mid_career_type.mid_career.applySteps.apply1.applyData"
            ),
            image: t("mid_career_type.mid_career.applySteps.apply1.image"),
            description: t(
              "mid_career_type.mid_career.applySteps.apply1.description"
            ),
          },
          {
            applyData: t(
              "mid_career_type.mid_career.applySteps.apply2.applyData"
            ),
            image: t("mid_career_type.mid_career.applySteps.apply2.image"),
            description: t(
              "mid_career_type.mid_career.applySteps.apply2.description"
            ),
          },
          {
            applyData: t(
              "mid_career_type.mid_career.applySteps.apply3.applyData"
            ),
            image: t("mid_career_type.mid_career.applySteps.apply3.image"),
            description: t(
              "mid_career_type.mid_career.applySteps.apply3.description"
            ),
          },
        ],
      };
  }
}
