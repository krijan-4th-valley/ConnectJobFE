import React from "react";
import classNames from "classnames";
import styles from "./styles.module.scss";
import Head from "next/head";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";

const TermOfUseJP = (props) => {
  const { title } = props;

  return (
    <>
      <Head>
        <title>{"For Employers - Term of use"}</title>
      </Head>
      <div className="container-padding">
        <div className={classNames(styles.section)}>
          <h1>利用規約</h1>
          <div className={styles.boxContent}>
            <div className={styles.divUnderline}>
              <h3>本規約について</h3>
            </div>
            <p className={styles.textNormal}>
              フォースバレー・コンシェルジュ（以下「当社」といいます）の製品及びサービスをご利用いただきありがとうございます。
              本規約は、当社が提供する全てのサービス（以下「本サービス」といいます）の利用条件を定めるものです。本サービスを利用する全てのお客様に適用される共通ルールと、個々のサービスに適用される個別ルールから成ります。以下を注意してお読みください。
            </p>
            <div className={styles.divUnderline}>
              <h3>1.共通ルール</h3>
            </div>
            <h4>1.1 定義</h4>
            <div>
              <span className={styles.textNormal}>
                (１)求職者　 ： Connect Job for
                Candidateに会員登録をしている者をいいます。求職者は、Connect Job
                for Candidateのサイトを利用することができます。
              </span>
              <span className={styles.textNormal}>
                (２)求人企業 ： Connect Job for
                Employersに会員登録している事業者をいいます。求人企業は、Connect
                Job for Employersのサイトを利用することができます。
              </span>

              <span className={styles.textNormal}>
                (３)Connect Job for Candidate： 当社の運営するConnect
                Jobと称するウェブサイトを通じて、当社が、会員に対して求人企業の求人情報を提供する等の機能を提供する転職希望者向けオンラインプラットフォームをいいます。
              </span>

              <span className={styles.textNormal}>
                (４)Connect Job for Employers：
                当社が運営する求人企業向けウェブサイトを通じて、求人企業に対して会員の求職者情報を提供する等の機能を提供する求人企業向けオンラインプラットフォームをいいます。
              </span>

              <span className={styles.textNormal}>
                (５)Connect Jobシステムまたは本システム：Connect Job for
                Candidate とConnect Job for Employersの総称です。
              </span>

              <span className={styles.textNormal}>
                (６)ユーザー：Connect
                Jobシステムにアカウント登録している求職者個人及び求人事業者すべてを指します。以下の規定において、求職者・求人企業の両方を指す場合もあれば、求職はあるいは求人企業の片方を指す場合もあります。
              </span>

              <span className={styles.textNormal}>
                (７)CV：Curriculum
                Vitaeの略。個人の属性、学歴、及び職歴を記載したものであり、求職者が本サイトにおいてアップロードします。
              </span>

              <span className={styles.textNormal}>
                (8)個人情報：会員個人に関する情報であって、当該情報を構成する氏名、住所、電話番号、メールアドレス、在籍学校名、その他の記述等により当該個人を識別できるもの（当該情報のみでは識別できないが、他の情報と容易に照合することができ、それにより当該個人を識別できるものを含む）を「個人情報」といいます。
              </span>
            </div>
            <br />
            <h4>1.2 会員登録</h4>
            <p className={styles.textNormal}>
              ユーザーがConnect
              Jobの利用を希望する場合、当社所定の会員登録手続にしたがって会員登録をしてください。
            </p>
            <br />
            <h4>1.3 個人情報</h4>
            <div>
              <span className={styles.textNormal}>
                ユーザーは、個人情報を当社に提供等するにあたり、以下の事項につき同意するものとします。
              </span>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (1)個人情報の管理者等
                </span>
                <span className={styles.tableListKana}>
                  ア　登録いただいた個人情報は当社・フォースバレー・コンシェルジュ株式会社（代表取締役　柴崎洋平）が管理します。当社の個人情報の取り扱い方針については、別途定める「プライバシーポリシー」及び「個人情報の取り扱いについて」に定める通りとします。
                </span>
                <span className={styles.tableListKana}>
                  イ　個人情報は以下の個人情報管理責任者が責任を持って管理します。
                  <br />
                  〒102-0083　東京都千代田区麹町
                  6丁目6－2　東急四谷ビル5F　WeWork東急四谷
                  <br />
                  フォースバレー・コンシェルジュ株式会社　コーポレート本部　担当取締役
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (2)　利用目的 <br />
                  ユーザーが提供したまたは当社が本サービスの過程で得た個人情報は当社が利用しますが、原則として以下の目的以外に使用することはありません。
                </span>
                <span className={styles.tableListKana}>
                  ア　本サービス及びそれに付随するサービス（お問い合わせ対応など）の運営管理
                </span>
                <span className={styles.tableListKana}>
                  イ　本サービスの改善に必要なデータの分析または解析
                </span>
                <span className={styles.tableListKana}>
                  ウ　会員認証、求人企業からのDM配送、電話によるセミナー案内等
                </span>
                <span className={styles.tableListKana}>
                  エ　提供を受けた個人情報をもとに、個人を特定できない形式による統計データを作成し、当該データにつき何らの制限なく利用すること
                </span>
                <span className={styles.tableListKana}>オ　【その他】　 </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (3)求人企業への提供 <br />
                  本サービス公式ホームページ利用行為（会員によるエントリー）において投稿もしくは発生した個人情報は、本サービスの運営目的の範囲内で求人企業もしくは本サービスに関連するイベントに提供されます。提供された個人情報は、エントリー後のインターンシップや採用活動の選考過程における連絡等の目的で各企業が管理します。各企業が管理する個人情報の取扱いについては、各社に直接お問い合わせください。求人企業は本サービス公式ホームページを利用して取得した個人情報をインターンシップや採用活動以外の目的で利用することは禁じられています。
                </span>
                <br />
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (4)求人企業以外の第三者への提供
                  <br />
                  登録いただいた個人情報について会員の同意を得ずに求人企業以外の第三者に提供することは、原則としていたしません。ただし、以下の場合は、関係法令に反しない範囲において、会員の同意なく登録内容を開示することがあります。
                </span>

                <span className={styles.tableListKana}>
                  ア 法令に基づく場合
                </span>

                <span className={styles.tableListKana}>
                  イ
                  人の生命、身体または財産の保護のために必要がある場合であって、本人の同意を得ることが困難であるとき
                </span>

                <span className={styles.tableListKana}>
                  ウ
                  公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合であって、本人の同意を得ることが困難であるとき
                </span>

                <span className={styles.tableListKana}>
                  エ
                  国の機関若しくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合であって、本人の同意を得ることにより当該事務の遂行に支障を及ぼすおそれがあるとき
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>(5)第三者の範囲</span>
                <br />
                次の各号に該当する場合は、当該個人情報の提供を受ける者は、前条の規定の適用については、前号の第三者に該当しないものとします。
                <br />
                <span className={styles.tableListKana}>
                  ア
                  当社が利用目的の達成に必要な範囲内において個人情報の取扱いの全部または一部を委託する場合
                </span>
                <span className={styles.tableListKana}>
                  イ
                  当社の合併その他の事由による事業の承継に伴って個人情報が承継される場合
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (6)委託先の監督
                  <br />
                  個人情報の取り扱いの全部または一部を委託する場合は、委託する個人情報の安全管理が図られるよう、委託を受けた者に対する必要、かつ、適切な監督を行います。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (7)開示等の問い合わせ窓口 <br />
                  当社は、個人情報取扱いに関する苦情及び相談への適切かつ迅速な対応に努めます。また、当社が保有する開示対象個人情報の開示等の求め(利用目的の通知、開示、訂正・追加または削除、利用または提供の停止）を受け付けます。開示等の求めの手続きにつきましては、以下までご連絡ください。
                </span>
              </p>
              <p className={styles.textListNormal}>
                〒102-0083　東京都千代田区麹町6丁目6－2
                東京都千代田区麹町6丁目6－2　東急四谷ビル　5F　WeWork東急四谷ビル　
                <br />
                フォースバレー・コンシェルジュ株式会社　総務部 総務課 <br />
                　　　　電話： 03-3263-6847　e-mail： privacy@4th-valley.com
                <br />
                　　　　（受付時間　月曜日～金曜日　祝祭日を除く　１０：００－１６：００）
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (8)個人情報を提供しなかった場合
                  <br />
                  本サービスの実施においてそれぞれ必要となる項目を入力いただかない場合、受けられないサービスもあります。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (9)本人が容易に認識できない方法による個人情報の取得
                </span>
                <br />

                <span className={styles.tableListKana}>
                  ア　当社は、プロフィール等の情報から、求職者の個人を特定できない形式による数字、統計データ等を作成し、その統計データ等につき何らの制限なく利用（求人企業への提案・市場の調査を含みますがこれに限られません）することができます。
                </span>

                <span className={styles.tableListKana}>
                  イ　当社は、CookieやJavaScript等の技術を利用して、会員登録時等に求職者から提供された情報のうち年齢・性別・職業・居住地域など個人が特定できない属性情報（組み合わせることによっても個人が特定できないものに限られます）や、サイト内における求職者の行動履歴（アクセスしたＵＲＬ・コンテンツ・参照順等）を取得することがあります。ただし、Cookie及び行動履歴には個人情報は一切含まれません。
                </span>

                <span className={styles.tableListKana}>
                  ウ　当社は、前項により取得した属性情報及び行動履歴など個人を特定できない情報について、何ら制限なく利用することができます。
                </span>
                <br />
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (10)免責
                  <br />
                  次の各号に該当する場合は、第三者による個人情報の取得について、当社は何らの責任も負いません。
                </span>
                <br />
                <span className={styles.tableListKana}>
                  ア
                  会員自らが本サービスの機能または別の手段を用いて特定の企業に個人情報を明らかにする場合
                  <br />
                </span>
                <span className={styles.tableListKana}>
                  イ
                  本人特定情報以外の登録した内容により、期せずして本人が特定できてしまった場合
                </span>
                <br />
              </p>
            </div>
            <h4>1.4 掲載及び会員登録の不承諾</h4>
            <div>
              <p className={styles.textNormal}>
                当社は、次の各号のいずれかに該当する場合は、当社の判断によって、会員登録希望者の申込を承諾しないことがあります。
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)ユーザーが本規約に同意しない場合
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)ユーザーが虚偽の情報により登録申込をした場合
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)ユーザーが過去に本規約またはその他利用規約に違反したことを理由として強制登録解除処分を受けた者である場合
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (４)ユーザーが反社会的勢力の構成員またはその関係者である場合
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (５)第３条の申込に対し当社が行う審査の結果、当社が不適当と判断した場合等その他当社が不適当と判断した場合
                </span>
              </p>
            </div>
            <h4>1.5 利用環境の整備</h4>
            <p className={styles.textNormal}>
              ユーザーは、本システムを利用するために必要なパソコンその他の通信機器及び通信手段等を自己の責任と費用において、適切に整備します。
              <br />
              ユーザーは自己の利用環境に応じて、不正アクセス及び情報漏洩の防止等のセキュリティ対策を講じます。
              <br />
              当社はユーザーの利用環境について一切関与せず、また一切の責任を負いません。
            </p>
            <h4>1.6 損害賠償</h4>
            <p className={styles.textNormal}>
              ユーザーが、本規約に違反し、当社または第三者に対し損害を与えた場合、ユーザーは、当社または第三者に対し直接または間接を問わず一切の損害の賠償義務を負担します。
            </p>
            <h4>1.7 システム機能の変更等</h4>
            <p className={styles.textNormal}>
              当社は、理由の如何を問わず、ユーザーに事前の通知をすることなく、本システムの機能の全部または一部を、変更、中断、または終了することができます。
            </p>
            <h4>1.8 本規約の変更</h4>
            <p className={styles.textNormal}>
              ユーザーは、当社が本サービスの機能の追加・変更を任意に行うことができること及びやむを得ない事情により本サービスの提供を中断・終了する場合があることを、予め承諾します。
              <br />
              本規約または追加規定の改定後にユーザーが対象となる本サービスを利用した場合、当該改定は当社とユーザーとの間の契約の一部となります。改定に同意しないユーザーは、本サービスの利用を中止してください。
            </p>
            <h4>1.9 保守作業等のための利用停止</h4>
            <div>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)当社は、次の各号に該当する場合にはユーザーへの事前の通知や承諾なしに、本システムの一時的な運営の停止を行うことがあり、利用者は、これを予め承諾します。
                </span>
                <br />
                <span className={styles.tableListKana}>
                  (ア)Connect Jobシステムにかかるサーバの保守またはConnect Job
                  システムの仕様変更もしくはシステムの瑕疵の修補等を行う場合
                </span>

                <span className={styles.tableListKana}>
                  (イ)天災地変その他非常事態が発生し、もしくは発生するおそれがあり、または法令等の改正・成立によりConnect
                  Jobシステムの運営が困難または不可能になった場合
                </span>

                <span className={styles.tableListKana}>
                  (ウ)その他当社がやむを得ない事由により本システムの運営上一時的な停止が必要と判断した場合
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)当社は、本項に定めるConnect
                  Jobシステムの運営の停止によって生じた利用者及び第三者の損害につき責任を負うものではなく、一切の利用料の返還等も行いません。
                </span>
              </p>
            </div>
            <h4>1.10 会員登録解除後の情報削除等</h4>
            <p className={styles.textNormal}>
              ユーザーは、登録解除その他の理由によりConnect
              Job会員でなくなった場合には、本システム上の一切の登録情報が削除されること、内容の確認ができなくなることを承諾します。ただし、当社は、これらについて削除の義務を負いません。
            </p>
            <h4>1.11 ユーザーの禁止事項</h4>
            <div>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)ユーザーは、本サービスまたは本サービスにより知り得た情報を利用する場合、利用される国及び地域における規制を遵守しなければならず、当社はユーザーの規制違反につき一切の責任を負いません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)本サービスのご利用に際しては、以下に定める行為（それらを誘発する行為や準備行為も含みます）を禁止します。
                </span>
                <span className={styles.tableListKana}>
                  ア法令、本規約または追加規定に違反する行為
                </span>
                <span className={styles.tableListKana}>
                  イ公序良俗に反する行為
                </span>
                <span className={styles.tableListKana}>
                  ウ当社または第三者の権利を侵害する行為
                </span>
                <span className={styles.tableListKana}>
                  エ他のユーザーに対する嫌がらせ、誹謗中傷、ネットストーキング、差別の助長、その他、他のユーザーの迷惑となる行為
                </span>
                <span className={styles.tableListKana}>
                  オ営業、宣伝、広告、勧誘、会員の募集など営利を目的とする行為（当社の認めたものを除きます）、面識のない異性との出会いや交際を目的とする行為、その他、本来予定している目的とは異なる目的で本サービスを利用する行為
                </span>
                <span className={styles.tableListKana}>
                  カ当社または第三者のソフトウェア、ハードウェア、サーバまたはネットワークの機能を破壊したり、妨害したりする行為
                </span>
                <span className={styles.tableListKana}>
                  キ他のユーザーの個人情報、登録情報、利用履歴などを無断で収集したり、収集した情報を第三者に開示しまたは本サービス以外での採用活動、ヘッドハンティングもしくは営業行為に利用したりする行為
                </span>
                <span className={styles.tableListKana}>
                  ク他のユーザーのアカウントを使用して本サービスを利用する行為
                </span>
                <span className={styles.tableListKana}>
                  ケ自己のアカウントを第三者に譲渡または貸与したり、事故のアカウント及びパスワードを第三者に開示したりする行為
                </span>
                <span className={styles.tableListKana}>
                  コ本サービスに含まれるソフトウェアのソースコードのリバースエンジニアリングや抽出を試みる行為
                </span>
                <span className={styles.tableListKana}>
                  サ本サービスを利用して、反社会的勢力に直接・間接に利益を提供する行為
                </span>
                <span className={styles.tableListKana}>
                  シボット等の自動化プログラムを用いることによって、本サービスを不正に操作したり、ほかのユーザーの自主的かつ合理的な選択を妨げたりする行為
                </span>
              </p>
            </div>
            <h4>1.12 違反行為等への対処</h4>
            <p className={styles.textNormal}>
              以下の場合、当社は、事前に通知することなく、ユーザーのデータ、コンテンツ、アカウントを削除したり、ユーザーへの本サービス提供を停止したりすることができるものとします。また、ユーザーが複数のアカウントを登録されている場合には、すべてのアカウントに対して同様の措置がとられることがあります。
              <span className={styles.tableListKana}>
                アユーザーが本規約または適用ある追加規定に違反した場合、もしくはそのおそれがあると当社が判断した場合
              </span>
              <span className={styles.tableListKana}>
                イ当社にお支払いいただく代金について支払いの遅滞が生じた場合、または代金決済手段として指定されたクレジットカードや銀行口座の利用が停止された場合
              </span>
              <span className={styles.tableListKana}>
                ウユーザーについて、破産、民事再生、会社更生、特別清算、その他の倒産手続きの申立てなど、ユーザーの瀋陽不安が発生したと当社が判断した場合
              </span>
              <span className={styles.tableListKana}>
                エアカウントが反社会的勢力またはその構成員や関係者によって登録または使用された場合、もしくはそのおそれがあると当社が判断した場合
              </span>
              <span className={styles.tableListKana}>
                オユーザーが１年以上アカウントを使用していない場合
              </span>
              <span className={styles.tableListKana}>
                カその他、ユーザーとの信頼関係が失われた場合など、ユーザーとの契約関係の継続が困難であると当社が判断した場合
              </span>
            </p>
            <h4>1.13 反社会的勢力等の排除</h4>
            <div>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)ユーザーは、現在及び将来において、次の各号に掲げる事項を表明し保証します。
                </span>
                <span className={styles.tableListKana}>
                  ア「暴力団員による不当な行為の防止等に関する法律」に定義する暴力団及びその関係団体、
                  その他の反社会的団体または勢力（以下「<b>反社会的勢力</b>
                  」といいます）ではないこと
                </span>
                <span className={styles.tableListKana}>
                  イ反社会的勢力を利用しないこと及びこれに準ずる行為をしないこと
                </span>
                <span className={styles.tableListKana}>
                  ウ反社会的勢力に対して資金等を提供し、または便宜を供与し、
                  もしくは便宜の供与を受ける等の関係を有していないこと、前各号のほか反社会的勢力と関係を有することによって社会的に非難されることがないこと
                </span>
                <span className={styles.tableListKana}>
                  エ反社会的勢力を名乗る等して相手方の名誉等の毀損、業務妨害、
                  不当要求行為またはこれに準ずる行為をしないこと
                </span>
                <span className={styles.tableListKana}>
                  オ役職員が反社会的勢力の構成員ではないこと
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)ユーザーは、前項各号の定めに対する違反を発見した場合は、直ちに当社にその事実を報告しなければなりません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)ユーザーが第１項各号のいずれかに該当することが明らかになった場合には、
                  当社は通知をすることなく契約を解除することができます。
                  ただし、当社は、本項に基づく解除により相手方に生じた損害について賠償する責任を負わず、
                  ユーザーは当社に損害が生じた場合には当社に損害を賠償しなければなりません。
                </span>
              </p>
            </div>
            <h4>1.14 問い合わせ先</h4>
            <div>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)本サービスに関するユーザーから当社への連絡は、
                  当社が運営するウェブサイト内の適宜の場所に設置するお問い合わせフォームの送信または当社が指定する方法により行っていただきます。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)本サービスに関する当社からユーザーへの連絡は、
                  当社が運営するウェブサイト内の適宜の場所への掲示その他、当社が適当と判断する方法により行ないます。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)ユーザーは、当社が、当社または当社のビジネスパートナーに関する広告または宣伝等を、
                  ユーザーが登録したメールアドレス宛に送信する可能性があることに同意のうえ、本サービスを利用するものとします。
                </span>
              </p>
            </div>
            <h4>1.15 準拠法及び管轄裁判所</h4>
            <p className={styles.textNormal}>
              本規約に関する準拠法は日本法とし、
              本規約に関して生じる一切の紛争については、
              東京地方裁判所または東京簡易裁判所を第一審の専属的管轄裁判所とします。
            </p>
            <h4>1.16 協議事項</h4>
            <p className={styles.textNormal}>
              ユーザー及び当社は、
              本規約に定めのない事項及び本規約の各条項の解釈について疑義が生じた場合には、
              互いに誠意をもって協議し解決します。
            </p>
            <h4>1.17 付則</h4>
            <p className={styles.textNormal}>2018年10月2日より適用 </p>
            <br />
            <br />
            <div className={styles.divUnderline}>
              <h3>2 個別ルール</h3>
            </div>
            <p className={styles.textNormal}>
              以下のサービスを利用する場合、以下のそれぞれの規定が適用されます。
            </p>
            <h4>2.1 Connect Job for Candidate</h4>
            <div>
              <p className={styles.textNormal}>
                <b>2.1.1 権利許諾</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)当社の求職者に対する許諾
                </span>
                <span className={styles.tableListKana}>
                  ア当社は、求職者に対し、当社が定める範囲内における本サービスの使用を許諾します。
                </span>
                <span className={styles.tableListKana}>
                  イ本サービス内で当社が提供する全てのコンテンツに関する権利は当社が有しており、
                  求職者に対し、当社が有する特許権、実用新案権、意匠権、商標権、著作権、権利性あるノウハウその他の知的財産権
                  （以下、単に「<b>知的財産権等</b>」といいます。
                  著作権法第27条及び28条に定める権利を含む）の実施または使用許諾をしません。
                </span>
                <span className={styles.tableListKana}>
                  ウ求職者は、本サービスのコンテンツをいかなる方法によっても複製、送信、譲渡、貸与、翻案その他の利用をすることはできません。
                </span>
                <span className={styles.tableListKana}>
                  エ当社は、求職者に対し、本サービスにつき再使用許諾権を付与しません。
                </span>
                <span className={styles.tableListKana}>
                  オ求職者が、登録解除その他の理由にかかわらず、会員資格を喪失した場合には、当社が求職者に対して許諾した本サービスの使用権は消滅します。
                </span>
                <span className={styles.tableListKana}>
                  カ当社は、いつでも求職者に対して許諾した本サービスの使用権の有効期間を変更できます。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)求職者の当社への使用許諾等
                </span>
                <span className={styles.tableListKana}>
                  ア当社は、求職者が、
                  本サービスを利用して求職活動上必要な個人情報
                  （CV、プロフィール、プロジェクトレポート、画像、動画等。以下「
                  <b>プロフィール等</b>
                  」といいます）を投稿した場合、そのプロフィール等を、以下の目的に必要な範囲内で、使用または第三者に使用許諾できます。
                </span>
                <span className={styles.tableListDot}>
                  ・本サービスの円滑な提供
                </span>
                <span className={styles.tableListDot}>
                  ・本サービスの構築、改良、メンテナンス、サービス向上
                </span>
                <span className={styles.tableListDot}>
                  ・その他これらに関連する事項に必要な範囲内で、
                  使用または第三者に使用許諾できます。
                </span>
                <span className={styles.tableListKana}>
                  イ求職者が登録する個人情報及びプロフィール等を使用するにあたっては、当社は、情報の一部または氏名表示を非表示にすることができます。
                  例えば、本サービスの運営及び円滑な提供のために、求職者は、プロフィール等が必要な情報を取捨選択された上でプロフィール等を求人企業が利用できることを承認します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.1.2 会員アカウントの保有・管理</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)求職者は１人につき１つの会員アカウント・パスワード・登録メールアドレス等（以下、あわせて「
                  <b>パスワード等</b>
                  」といいます）を保有します。１人が複数のパスワード等を保有すること、複数人が１つのパスワード等を共同して保有することはできません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)求職者はパスワード等の管理責任をいかなる場合においても自己の責任として負います。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)求職者は、いかなる場合においても、会員アカウントを第三者に譲渡、貸与、売買または担保に供することはできません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (４)本条第１号、第２号及び第３号の規定は、当社が別に認めたものについては適用しません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (５)パスワード等の管理不十分、使用上の過誤、第三者の使用等による損害の責任は、
                  理由の如何を問わず求職者が負い、当社は一切責任を負いません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (６)求職者は、アカウントまたはパスワードを第三者に知られた場合、
                  またはそれらを第三者に使用されるおそれのある場合には、
                  直ちに当社にその旨連絡するとともに、当社の指示があるときにはこれに従います。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.1.3 求職活動に関わる個人情報</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)求職者は、本サービス会員となった後、当社の定める掲載基準の範囲内において、自己の責任と判断においてプロフィール等を投稿します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)求職者は、プロフィール等に他者の個人情報を記載してはならないこと、及び、プロフィール等に個人情報が含まれていた場合には、当社によりその部分が削除または修正されることに同意します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)求職者がプロフィール等を投稿した場合に、プロフィール等は求人企業に対し閲覧可能な状態になります。求職者は、プロフィール等の内容に変更が生じた場合には、直ちに修正を行います。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (４)プロフィール等の情報を投稿する求職者は、当社に対し、当該情報の真実性、正確性及び当該情報が第三者の権利を侵害していないことを保証するものとします。万一、第三者との間でなんらかの紛争が発生した場合には、当該求職者の費用と責任において問題を解決するとともに、当社になんらの迷惑または損害を与えないものとします。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (５)当社は、プロフィール等が掲載基準に反することまたは事実に反することが明らかになった場合、
                  もしくは求職者が本サービスを適切に利用していない事情がある場合等、
                  当社が本サービスの運営上必要と判断した場合には以下の行為をする権限があります。
                  また当社は、それによって生じたいかなる損害についても一切責任を負いません
                </span>
                <span className={styles.tableListKana}>
                  アプロフィール等の自発的削除・訂正を求めること
                </span>
                <span className={styles.tableListKana}>
                  イプロフィール等の公開範囲を変更し、または閲覧できない状態（非公開）にすること
                </span>
                <span className={styles.tableListKana}>
                  ウ事前の通知なしにその登録情報の全部または一部を削除変更すること
                </span>
                <span className={styles.tableListKana}>
                  エ求職者がアップロードしたファイルを自由に削除すること
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (６)求職者は、プロフィール等を投稿した場合、本サービスの管理・運営に必要な範囲で、そのプロフィール等を当社が利用することを予め承諾します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (７)求職者は、求職者が本サービスを利用して投稿したプロフィール等の情報について当社に保存義務がないことを認識し、必要な情報については適宜自らの責任においてバックアップをとるものとします。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.1.4 情報提供及びアンケート等の実施</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)情報提供等の実施
                </span>
                <span className={styles.tableListKana}>
                  ア当社は、求職者に対して、新システム機能の告知、広告配信、メールマガジン配信、本サービス運営上の事務連絡、その他情報の提供を行うことができます。
                </span>
                <span className={styles.tableListKana}>
                  イ当社は、求職者が情報の提供を希望しない旨を、事前または事後に当社所定の方法で通知した場合は、本サービスの提供に必要なときを除いて、情報の提供を行いません。
                </span>
                <span className={styles.tableListKana}>
                  ウ当社は、求職者の情報の提供の希望の有無とは無関係に、求職者が登録したメールアドレスにメールの配信を行ったのにもかかわらず、エラー通知が一定回数以上届いたとき、または第三者から苦情等があったときには、求職者のメールアドレスをメール配信先から削除することがあります。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)アンケート等の実施
                </span>
                <span className={styles.tableListKana}>
                  ア当社は、求職者がConnect
                  Job会員でなくなった後に、応募状況、内定状況、転職状況を含む本サービス及びその利用に関するアンケート等を実施することがあります。
                </span>
                <span className={styles.tableListKana}>
                  イ求職者は、前号の場合に、自らの責任に基づいて情報や意見等を提供し、自己の提供する情報や意見等については、当社に対し真実性・正確性を保証します。
                </span>
                <span className={styles.tableListKana}>
                  ウ当社は、前号のアンケート等の結果につき、本サービスの運営に必要な範囲で、求職者の事前の承諾なくして利用ないし第三者に利用許諾します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.1.5 免責</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)求職者は、求職者自身の自己責任において本サービスを利用し、当社は本サービスを利用してなされた一切の行為及びその結果について一切の責任を負いません。ただし、当社の責めに帰すべき事由により、求職者に損害が生じた場合を除きます。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)求人案件の管理・表示等から生じた損害
                </span>
                <span className={styles.tableListKana}>
                  ア当社は、本サイトから理由の有無を問わず求人案件を除外または削除することができ、求人案件を除外または削除したことによって生じた損害につき一切の責任を負いません。
                </span>
                <span className={styles.tableListKana}>
                  イ当社は、求人案件等の情報、求人企業及び求人企業の言動・行動について一切管理しておらず、これらの合法性・道徳性・信頼性・正確性及び入手可能性を保証せず、これらについて一切の責任も負いません。求職者はこれを了承し、自己の責任において本サービスを利用します。
                </span>
                <span className={styles.tableListKana}>
                  ウConnect
                  Jobシステムは、プロフィール等を参照し、ＡＩ（artificial
                  intelligence）を用いて相性が良いものとして推薦する求人企業を求職者に提示し、また推薦する求職者を求人企業に提示します。当社は、推薦者として求人企業に提示する、またはしないことから求職者に生じた損害につき一切の責任を負いません。
                </span>
                <span className={styles.tableListKana}>
                  エ本サービスは求職者に面接、就職または雇用を保証するわけではありません。当社は、求職者が面接及び就職をできなかったこと、または雇用されなかったことにつき一切
                  の責任を負いません。
                </span>
                <span className={styles.tableListKana}>
                  オ当社は、本サービスの内容についての技術的不正確さや誤字、誤植がないこと、不具合や障害が生じないことを保証せず、これらについて一切の責任を負いません。
                </span>
                <span className={styles.tableListKana}>
                  カ当社は、本サービスに掲載されている広告等の外部サイトの内容の合法性・道徳性・信頼性・正確性を保証せず、外部サイトがこれらを欠いていることについて一切の責任を負いません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)求職者と第三者間の紛争
                </span>
                <span className={styles.tableListKana}>
                  ア当社は、求人情報に関する個別の雇用契約等の仲介やその契約上生じる争議、または求人企業が求職者の個人情報を含む情報を誤用した場合等の求職者と第三者間の紛争に関して一切関与しません。
                </span>
                <span className={styles.tableListKana}>
                  イ当社は以下の場合を含めて本サービスを利用することによって生じた、求職者と他の求職者、求人企業その他第三者との間の紛争等につき一切の責任を負わず、求職者が自身の責任と費用において解決しなければなりません。
                </span>
                <span className={styles.tableListKana}>
                  ・求職者が他者の名誉を毀損した場合
                </span>
                <span className={styles.tableListKana}>
                  ・求職者が他者のプライバシー権を侵害した場合
                </span>
                <span className={styles.tableListKana}>
                  ・求職者が許諾なく第三者の個人情報を開示した場合
                </span>
                <span className={styles.tableListKana}>
                  ・求職者が著作権法に違反する行為を行った場合
                </span>
                <span className={styles.tableListKana}>
                  ・その他、求職者が他者の権利を侵害した場合
                </span>
                <span className={styles.tableListKana}>
                  ウ当社は、本サービス外での求職者同士の連絡等求職者間での交流につき、一切責任を負いません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (４)当社に責めに帰すべき事由がある場合を除き、次の事項に起因または関連して生じた一切の損害について、当社は賠償責任を負いません。
                </span>
                <span className={styles.tableListKana}>
                  ア求職者が本サービスを利用したこと、または利用ができなかったこと
                </span>
                <span className={styles.tableListKana}>
                  イ求職者が本サービスを通じて取引を行い、情報を入手しもしくは役務を代替させるために費用を要したこと
                </span>
                <span className={styles.tableListKana}>
                  ウ求職者の送信（発信）やデータへの不正アクセスや不正な改変がなされたこと
                </span>
                <span className={styles.tableListKana}>
                  エ本サービス内における第三者による発言、送信（発信）や行為
                </span>
                <span className={styles.tableListKana}>
                  オその他本サービス及び当社からの情報提供に関連する事項
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (５)賠償の範囲 <br />
                  当社は、その求職者が直接かつ現実に被った損害を上限として損害賠償責任を負い、本利用規約またはその他の利用規約等が消費者契約法（平成１２年法律第６１号）第２条第３項の消費者契約に該当し、かつ、当社が債務不履行または不法行為に基づき損害賠償責任を負う場合については、当社に故意または重大な過失があるときを除いて、特別な事情から生じた損害等（損害発生につき予見し、または予見し得た場合を含む。）については責任を負いません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.1.6 会員登録解除</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)求職者による登録解除 <br />
                  求職者がConnect
                  Job会員の登録解除を希望する場合には、求職者は、当社所定の方法により、当社に登録解除の申出を行います。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)当社による登録解除
                  <br />
                  当社は、求職者が次の各号に掲げるいずれかに該当する場合には、当社の判断によって、強制的な登録解除処分、プロフィール等の情報の全部もしくは一部の削除、及び公開範囲の変更等を行うときがあります。当社は、それによって生じたいかなる損害についても一切責任を負いません。
                </span>
                <span className={styles.tableListKana}>
                  ア会員登録時点で、当社の定める会員基準を満たしていなかったことが明らかとなった場合
                </span>
                <span className={styles.tableListKana}>
                  イ本規約またはその他の利用規約等に違反した場合
                </span>
                <span className={styles.tableListKana}>
                  ウ虚偽の情報を提供または登録した場合
                </span>
                <span className={styles.tableListKana}>
                  エ求人企業、当社または第三者に不利益を与える行為、誹謗・中傷・苦情・差別発言等の不適切な行為、または名誉もしくは信用を損う行為があった場合
                </span>
                <span className={styles.tableListKana}>
                  オ犯罪に結びつく行為があった場合
                </span>
                <span className={styles.tableListKana}>
                  カ法令または公序良俗に反する行為があった場合
                </span>
                <span className={styles.tableListKana}>
                  キ本サービスまたは当社のその他のサービスの運営を妨げる行為があった場合
                </span>
                <span className={styles.tableListKana}>
                  ク会員登録後１年以上経過しても、本システムに一度もログインしなかった場合
                </span>
                <span className={styles.tableListKana}>
                  ケその他、当社が不適切と判断した場合
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.1.7 集団訴訟の権利放棄</b> <br />
                求職者は、本サイトの利用に関して、集団訴訟の原告または集団の代表として当社を訴えること、また、当社に対するいかなる形の集団訴訟にも当社の相手方として参加できません。
              </p>
            </div>
            <h4>2.2 Connect Job</h4>
            <div>
              <p className={styles.textNormal}>
                Connect JobはConnect Job for
                Candidateの一機能であり、当社のキャリアコンサルタント（以下「
                <b>Connect Job Agent</b>
                」といいます）による求職希望の個人のユーザーに対する求職サポートです。
              </p>
              <p className={styles.textNormal}>
                <b>2.2.1 Connect Jobの利用対象</b> <br />
                Connect Jobのアカウントを持つすべての個人の求職者は、Connect Job
                Plusを利用できます。
              </p>
              <p className={styles.textNormal}>
                <b>2.2.2 Connect Jobへの利用申込</b> <br />
                求職者は、本利用規約への同意をもってConnect Job
                Plusを利用することができます。
              </p>
              <p className={styles.textNormal}>
                <b>2.2.3 Connect Jobの利用停止</b> <br />
                求職者は、当社所定の手続きによっていつでもConnect Job
                Plusの利用を停止することができます。
              </p>
              <p className={styles.textNormal}>
                <b>2.2.4 Connect Job Agentによる就職支援活動への承諾</b>
                <br />
                Connect Job Agentは、Connect Job
                Plusのwebサイト上及び個人宛てのメールにおいて、各種就職関連情報・当社主催イベント情報の提供、Connect
                Job
                Plus利用企業の委託を受けてクライアント企業個別の就職・イベント案内、アンケート調査依頼を行うほか、電話やオンラインコミュニケーションツールを使い面接・カウンセリングを行います。ご本人の権利関係に影響を及ぼすため、求職者のプロフィール等編集、各種募集への応募行為は必ず求職者ご自身で行っていただきます。
              </p>
            </div>
            <h4>2.3 Connect Job for Employer</h4>
            <div>
              <p className={styles.textNormal}>
                <b>2.3.1 求人企業アカウントの保有</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)求人企業は１社につき１つのアカウント・パスワードを保有します。当社が特に認めない限り、１社が複数のアカウント・パスワードを保有すること、複数人が１つのアカウント・パスワードを共同して保有することはできません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)求人企業は、当社より付与されるアカウント・パスワードの使用、変更及び管理について一切の責任を負い、求人企業と当社間での個別の定めがある場合を除き、求人企業は、そのアカウント・パスワードを第三者に使用させ、もしくは貸与、譲渡または担保に供することはできません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)求人企業に付与されたアカウント・パスワードにより本サービスが利用された場合は、それが第三者の利用であっても、求人企業自身の利用とみなされ、求人企業は、いかなる事由によっても、その利用に係る一切の責任を負います。ただし、当社の責に起因する場合はこの限りではありません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.2 利用申込</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)会員登録後、求人企業が本規約、プライバシーポリシー及びConnect
                  Jobの追加規定（申込書等に記載されている注意事項などを含みます）の全てに留保なく同意し、かつ、所定の契約審査を経て当社が申込を承諾する旨求人企業に通知したときに、当社と求人企業との間に、Connect
                  Job for Employerの利用に関する契約（以下、「<b>利用契約</b>
                  」といいます）が成立し、利用開始となります。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)当社は、求人企業からConnect Job for
                  Employerの利用申し込みがあった場合、求人企業から有料プランの申込みがあった場合及び求人企業のご利用期間が一定期間を経過した場合、当社の所定の基準に従って、求人企業の契約審査を行ないます。当社は、契約審査にあたり、事業内容についてのお問い合わせまたは必要書類の提供もしくは提示を求めることがございます。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)なお、前項の契約審査基準は、法令の改正、求人企業のご利用状況、社会情勢等に応じて、変更されることがございます。また、契約審査基準は公表しておりません。審査内容や結果についてのお問い合わせにはご回答できませんのでご了承ください。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.3 利用料</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)求人企業は、本サービスのうち有償のサービスについて、所定の利用料を、当社所定の期限までに、当社所定の方法で支払うものとします。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)期限までに利用料をお支払いいただけない場合、当社は、期限の翌日から支払済みに至るまでの期間について年14.6%の遅延損害金を請求できるものとします。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)当社は、法令に基づき回収し、税務当局に対して支払わなければならない税金（消費税を含みますが、これに限られません）を、その時々において適用される税率または税額に応じて、利用料に加えて徴収することができます。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (４)当社は、求人企業から利用申込に際して通知された住所地をもって消費税の内外判定を行うものとし、通知された住所地の誤りにより消費税の徴収に問題が発生した場合、ユーザーがその責任を負うものとします。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.4 利用料の不返還</b> <br />
                当社は、求人企業との利用契約の解除その他のいかなる理由により掲載期間中に本サービスに基づく掲載が終了した場合であっても、求人企業より受領済みの料金については一切返還せず、また求人企業は当社に対し、別段の定めがある場合を除き、取り決めた料金の未了・未払分についての支払義務を負います。
              </p>
              <p className={styles.textNormal}>
                <b>2.3.5 著作権等</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)本規約または利用契約に別段の定めのない限り、本サービスを通じて当社が提供する情報（その集合体を含む）に関する著作権等の知的財産権等及びその他の財産権は、当社に帰属します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)求人情報に含まれる各コンテンツ（情報・文書・写真・画像・映像・ソフトウェア等を含む）に関する知的財産権等は、求人企業が従前から知的財産権を有するものを除き、当社に帰属し、求人企業はこれに関して著作者人格権を行使しません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.6 秘密保持</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)求人企業及び当社は、本サービスに関連して知り得た相手方の営業上・技術上の秘密（掲載の内容含む）に属する情報（以下、総称して「
                  <b>秘密情報</b>
                  」といいます）及び個人情報を、書面による事前の承諾なくして、採用選考等本来の目的以外で使用してはならず、また第三者（本契約に定める再委託先は除く）に漏洩等しません。ただし、次の各号のいずれかに該当する情報は、秘密情報から除きます。
                </span>
                <span className={styles.tableListKana}>
                  ア開示の時点で既に保有または公知にされたもの及び開示後秘密情報を受領した当事者（以下「
                  <b>受領者</b>」といいます）の責任によらずして公知となったもの
                </span>
                <span className={styles.tableListKana}>
                  イ受領者が第三者から秘密保持義務を負うことなく正当に入手したもの
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２) 本条の規定は、掲載終了後も存続します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.7 求人情報等の開示・公開・利用</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)前条にかかわらず、申込書に基づいて求人企業が当社の運営する本サービス等に求人情報を掲載した場合、求人企業は、その掲載求人情報が当社と提携している第三者のポータルサイト等に、それぞれの形式によって掲載される可能性があることを予め承諾します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)当社は、本サービスにおいて求職者から提供された企業情報及び求人情報並びにページビュー、その他利用記録等を集計・分析し、個人を識別・特定できないように加工したうえで統計データ等を作成し、これらを何らの制限なく利用できます。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.8 求人企業の義務</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)求人企業は、本サービスに基づき求職者から質問・応募・登録・その他の連絡があった場合、速やかに求職者に返信を行います。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)本サービスに掲載された求人情報に対して本サービスを通じて応募があった場合、求人企業は、速やかに選考結果または採否を明示的に求職者に連絡します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)求人企業は、事前に当社の書面による承諾を得た場合を除き、当社が知的財産権等を有するコンテンツを複製・公開・送信・頒布・譲渡・貸与・翻訳・翻案・使用許諾・転載・再利用等しません。また、本サービスの再使用許諾をすることはできません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (４)求人企業が前項に違反した場合には、当社は、情報の掲載、そのコンテンツの複製、転載等の使用を差し止める権利を有します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (５)求人企業は、求人企業が掲載情報に使用する写真、ロゴマーク、文書等の情報を当社に提供する場合、第三者の知的財産権等その他一切の権利を侵害しないこと及び当社に対し掲載情報の内容が事実に反しないことを保証します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (６)求人企業は、その名称、住所または請求書の送付先等に変更があった場合、速やかに当社に届け出ます。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (７)求人企業は、本サービスまたは本サービスにより知り得た情報を利用する場合、利用される国、地域における規制を遵守しなければならず、当社は求人企業の規制違反につき一切の責任を負いません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (８)求人企業は、その求人票を作成するにあたり、その内容を公序良俗に反さず、反社会的ではなく、差別的でないものとし、また、各業界の関連法令の法規制等を遵守するものとします。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (９)求人企業は、従事すべき業務の内容及び賃金、労働時間その他の労働条件（以下「従事すべき業務の内容等」といいます）を明示するとともに、次に掲げる事項を遵守するものとします。
                </span>
                <span className={styles.tableListKana}>
                  ア明示する従事すべき業務の内容等は、誇張されたものでないこと。
                </span>
                <span className={styles.tableListKana}>
                  イ労働時間に関しては、始業及び終業の時刻、所定労働時間を超える労働、休憩時間、休日、裁量労働制の有無等について明示すること。
                </span>
                <span className={styles.tableListKana}>
                  ウ賃金に関しては、賃金形態、基本給、定額的に支払われる手当、通勤手当、昇給に関する事項等について明示すること。また、固定残業代を採用する場合は、その計算方法（固定残業時間及び金額を明らかにするものに限ります）、固定残業代を除外した基本給の額、固定残業時間を超える時間外労働、休日労働及び深夜労働分についての割増賃金を追加で支払うこと等を明示すること。
                </span>
                <span className={styles.tableListKana}>
                  エ従事すべき業務の内容等の事項の一部をやむを得ず別途明示することとするときは、その旨を併せて明示すること。
                </span>
                <span className={styles.tableListKana}>
                  オ候補者の理解のために、従事すべき業務の内容等の水準、範囲等を可能な限り限定すること。
                </span>
                <span className={styles.tableListKana}>
                  カ職場環境を含め、可能な限り具体的かつ詳細に明示すること。
                </span>
                <span className={styles.tableListKana}>
                  キ明示する従事すべき業務の内容等が労働契約締結時の従事すべき業務の内容等と異なる可能性がある場合は、その旨を併せて明示するとともに、従事すべき業務の内容等が既に明示した内容と異なることとなった場合には、候補者に速やかに知らせること。
                </span>
                <span className={styles.tableListKana}>
                  ク試用期間中と試用期間終了後の従事すべき業務の内容等が異なるときは、それぞれの従事すべき業務の内容等を示すこと。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.9 アンケートの実施</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)当社は、求人企業との契約中または契約終了時に、本サービス及びその利用に関するアンケートを実施することがあります。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)求人企業は、前項の場合に、自らの責任に基づいて情報や意見等を提供し、自己の提供する情報や意見等については、当社に対し真実性・正確性を保証します。{" "}
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)当社は、前項のアンケートの結果につき、求人企業の事前の承諾なくして本サービスの運営に必要な範囲で利用ないし第三者に利用許諾できます。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.10 掲載解除</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)求人企業が利用契約解除を希望する場合には、求人企業は、当社所定の方法により、当社に利用契約解除の申出を行います。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)当社は、求人企業が次のいずれかに該当する場合には、事前の催告を要することなく即時に掲載を停止または利用契約を解除することができ、本サービスにより生じる料金等について、求人企業は当然に期限の利益を喪失します。
                </span>
                <span className={styles.tableListKana}>
                  ア本規約または利用契約等における義務に違反した場合
                </span>
                <span className={styles.tableListKana}>
                  イ掲載内容において、虚偽の事項を通知したことが判明した場合
                </span>
                <span className={styles.tableListKana}>
                  ウ手形もしくは小切手が不渡りとなった場合、または支払停止状態に至った場合
                </span>
                <span className={styles.tableListKana}>
                  エ差押え、仮差押え、仮処分もしくは競売の申立があった場合、または租税滞納処分その他公権力の処分を受けた場合
                </span>
                <span className={styles.tableListKana}>
                  オ破産手続開始、民事再生手続開始、会社更生手続開始もしくは特別清算開始の申立等があった場合
                </span>
                <span className={styles.tableListKana}>
                  カ経営主体もしくは資本構成に大幅な変更を生じたことにより当社の円滑な業務運営に支障をきたし、またはそのおそれのある場合
                </span>
                <span className={styles.tableListKana}>
                  キ掲載を継続しがたい法令違反並びに公序良俗違反があった場合
                </span>
                <span className={styles.tableListKana}>
                  ク求人企業の本サービスの利用に関連して当社の信用もしくは名誉を毀損し、またはそのおそれのある場合
                </span>
                <span className={styles.tableListKana}>
                  ケ求人企業の本サービスの利用方法が本サービスの趣旨から外れていると当社が判断する事由があり、かつ求人企業が相当期間を定めた上での是正催告に応じない場合
                </span>
                <span className={styles.tableListKana}>
                  コその他、掲載が継続しがたいと認められる場合、またはそのおそれがあると当社が判断した場合
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.11 自動更新</b> <br />
                利用契約は、追加規定に別段の定めのない限り、当初の契約期間が満了した時点で自動的に更新されます。更新を拒絶するためには、事前に当社所定の契約終了手続（更新拒絶手続）を行う必要があります。契約終了手続（更新拒絶手続）を怠った結果、契約が自動更新された場合、更新期間に対応する利用料金が発生しますのでご注意ください。
              </p>
              <p className={styles.textNormal}>
                <b>2.3.12 免責</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)当社は、以下の事由があることを保証するものではなく、これらの事由がなかったことから生じた損害について責任を負いません。
                </span>
                <span className={styles.tableListKana}>
                  ア求職者が提出するプロフィール等の合法性・道徳性・信頼性・正確性・有用性・入手可能性並びに求職者との面接及び採用の確実性
                </span>
                <span className={styles.tableListKana}>
                  イ本サービスの内容についての技術的不正確さや誤字及び誤植がないこと、不具合や障害が生じないこと
                </span>
                <span className={styles.tableListKana}>
                  ウ天災地変やネットワーク障害その他の不可抗力が起こった場合の本サービスの提供
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)本サービスの提供または利用に関連して、求人企業と求職者、他の求人企業及びその他第三者との間に紛争等が発生した場合、当社は、かかる紛争につき何ら関与せず、責任を負いません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)求人企業が、本サービスに関連して第三者からクレームを受けまたは第三者との間で紛争が生じた場合、求人企業は、直ちにその内容を当社に通知すると共に、求人企業の費用と責任において、そのクレームまたは紛争を処理し、その進捗及び結果を当社に報告します。当社はかかる紛争処理につき何ら関与せず、責任を負いません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (４)当社が、求人企業による本サービスの利用に関連して第三者からクレームを受けまたは第三者との間で紛争が生じた場合、求人企業は、当社が支払いを余儀なくされた金額その他の損害を賠償し、当社は一切の責任を負いません。
                </span>
              </p>
              <p className={styles.textNormal}>
                <b>2.3.13 損害賠償</b>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (１)本規約１．１０の場合に加えて、求人企業が、本規約２．３．１０(２)項各号の事由に該当した場合、または本サービスの利用に関連して当社に対し損害を与えた場合、求人企業は当社に対し直接または間接を問わず一切の損害の賠償義務を負担します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (２)当社は、本サービスの提供に際して、本規約における各免責規定違反の場合も含め、当社の故意または重過失により求人企業に損害を与えた場合について、これを賠償します。
                </span>
              </p>
              <p className={styles.textNormal}>
                <span className={styles.tableListNumber}>
                  (３)前項または法律の適用により当社が損害賠償義務を負う場合に、賠償すべき損害の範囲は、求人企業に現実に発生した通常の損害に限ります（逸失利益を含む特別の損害は含まない）。その場合、賠償すべき損害の額は、その損害発生時までに求人企業が当社に現実に支払った利用料金の直近１年間（契約期間が１年間に満たない場合は、その契約期間）の総額を限度とします。
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const headerType = "normal";
export default withAuth(withLayout(TermOfUseJP, headerType), false);
