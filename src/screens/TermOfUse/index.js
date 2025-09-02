import React from "react";
import styles from "./TermOfUse.module.scss";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";

const TermOfUse = (props) => {
  const { title } = props;
  return (
    <div className="container-padding my-5">
      <div className={styles.section}>
        <h1>Term of Use</h1>
        <div className={styles.boxContent}>
          <h3>This Terms of Use</h3>
          <p className={styles.textNormal}>
            We are grateful to your use of the products and services of Fourth
            Valley Concierge Corporation (hereinafter referred to as
            <b>"FVC"</b>). This Terms of Use (hereinafter referred to as
            <b>“ToC”</b>) set forth the terms and conditions for the use of all
            services provided by FVC (hereinafter referred to as the
            "Services"). It consists of Common Policies applicable to all
            customers who use these Services and Individual Policies applicable
            to individual services. FVC appreciates your kind and careful
            attention to the following:
          </p>
          <h3>1.Common Policies</h3> <h4>1.1 Definitions</h4>
          <div>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>“
                <b>Job Applicant(s)</b>” means those who are registered as
                members in Connect Job for Candidate. Job Applicants can use
                websites of Connect Job for Candidate.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>“
                <b>Recruiting Company(ies)</b>” means the enterprises that are
                registered as members of Connect Job for Employer. Recruiting
                Companies can use websites of Connect Job for Employer.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>“
                <b>Connect Job for Candidate</b>” means the online platform for
                Job Applicants whereby FVC provides members with recruiting
                information of Recruiting Companies, etc., through a website
                named Connect Job operated by FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>4.</span>“
                <b>Connect Job for Employer</b>” means the online platform for
                Recruiting Companies which provides Recruiting Companies with
                recruiting information on members, etc., through a website for
                Recruiting Companies operated by FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>5.</span>“
                <b>Connect Job System</b>” or simply “System” is a generic name
                for Connect Job for Candidate and Connect Job for Employer.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>6.</span>“<b>User(s)</b>
                ” mean all (individual) Job Applicants and Recruiting Companies
                who/which are registered in Connect Job System. It may refer to
                (i) both Job Applicants and Recruiting Companies or (ii) either
                Job Applicants or Recruiting Companies.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>7.</span>“<b>CV(s)</b>”
                is the abbreviation of Curriculum Vitae. Individual attributes,
                academic background and job history are described in CVs. CVs
                are uploaded by Job Applicants on this website.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>8.</span>“
                <b>Personal Information</b>” means the information of the
                individual member such as name, address, telephone number,
                e-mail, school name and other information which can identify the
                specific member (including such information as will not, by
                itself, identify any specific member but will allow easy
                reference to other information and will thereby enable the
                identification of the specific member).
              </span>
            </p>
          </div>
          <h4>1.2 Membership Registration</h4>
          <p className={styles.textNormal}>
            In the event any User desires to use Connect Job System, such User
            shall register as a member in accordance with the membership
            registration procedures prescribed by FVC.
          </p>
          <h4>1.3 Personal Information</h4>
          <div>
            <p className={styles.textNormal}>
              In providing the Personal Information to FVC, Users shall agree on
              the following matters:
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span> Personal
                Information Administrator, etc.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span> Registered
                Personal Information registered shall be administrated by FVC
                (Representative Director, Yohei Shibasaki). FVC’s policy on the
                handling of <br />
                Personal Information shall be as set forth in the "Privacy
                Policy" and "Handling of Personal Information" separately
                provided.
              </span>
              <br />
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span> Personal
                Information shall be administered responsibly by the following
                Personal Information Custodians: <br />
                WeWork Tokyu Yotsuya, 6-6-2 Kojimachi, Chiyoda-ku, Tokyo,
                102-0083 Japan
                <br />
                Director in charge of Corporate Headquarters, Fourth Valley
                Concierge Corporation
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span> Purpose of use
                <br />
                Personal Information provided by Users or obtained in the course
                of this Services will be used by FVC and will not be used for
                any purpose other than the following:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>Operation and
                management of the Services and related services (inquiry
                handling, etc.);
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>Analysis of
                data required for improvement of the Services;&nbsp;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>Membership
                certification, direct marketing delivery from Recruiting
                Companies, and providing information on seminars by telephone,
                etc.;
                <br />
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iv.</span>Producing
                statistical data in a form that cannot identify an individual
                based on the Personal Information provided and using the data
                without any
                <br />
                restrictions; and
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>v.</span>[Others]
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span> Providing
                Personal Information to Recruiting Companies <br />
                Based on the use of the official website of the Services (i.e.,
                entries by members), we provide Personal Information (which are
                directly provided from Users, and generated on the use of
                Services) to Recruiting Companies or providers of events related
                to the Services. And the Personal Information will be
                administered by each company for the purpose of internships
                after entry and communication in the selection process for
                recruiting activities. As for the handling of Personal
                Information by each company, kindly contact each company
                directly. Recruiting Companies are prohibited from using
                Personal Information obtained through the official website of
                the Services for purposes other than internships and recruitment
                activities.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>4.</span> Providing
                Personal Information to third parties other than Recruiting
                Companies
                <br />
                FVC will not, in principle, provide any registered Personal
                Information to a third party other than Recruiting Companies
                without the consent of the member. Provided, however, that in
                the event of the following, the registration details may be
                disclosed without the consent of the member to the extent that
                such disclosure does not violate the applicable laws and
                regulations:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>when based on
                the laws and regulations;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>when the
                provision of Personal Information is necessary to protect the
                life, body, or property of an individual and it is difficult to
                obtain the consent of the subject person;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>when the
                provision of Personal Information is particularly necessary for
                the improvement of public health or the promotion of healthy
                development of children and it is difficult to obtain the
                consent of the subject person; or
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iv.</span>when it is
                necessary to cooperate with governmental authorities, a local
                government, or those entrusted by them for implementation of the
                measures prescribed by laws and obtaining the consent of the
                subject person is likely to impede the implementation of such
                measures.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>5.</span> Scope of Third
                Parties <br />
                In the following cases, the recipient of Personal Information
                will not fall under any of the third parties set forth in the
                preceding article with respect to the application of the
                preceding article:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>Where the
                handling of Personal Information is entrusted in whole or in
                part within the scope necessary for the achievement of the
                Purpose of Use; or
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>Where Personal
                Information is transferred as a result of the business
                succession due to a merger or any other reason.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>6.</span>Supervision of
                Consignees <br />
                If the handling of Personal Information is entrusted or
                consigned in whole or in part, FVC will exercise necessary and
                appropriate supervision over the consignee in order to ensure
                the safety management of the entrusted Personal Information.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>7.</span>Contact for
                Inquiries about Disclosure, etc. <br />
                FVC strives to respond appropriately and promptly to complaints
                and inquiries about the handling of Personal Information. FVC
                will accept requests for disclosure of Personal Information held
                by FVC subject to disclosure (notification of the purpose of
                use, disclosure, correction, addition, or deletion, or
                suspension of use or providing information). For details on the
                procedures for requesting disclosure, please contact:
              </span>
            </p>
            <p className={styles.textListNormal}>
              WeWork Tokyu Yotsuya, 6-6-2 Kojimachi, Chiyoda-ku, Tokyo, 102-0083
              Japan
              <br />
              FVC General Affairs Section, General Affairs Department
              <br />
              Telephone: +81-50-1745-6740 E-mail:privacy@4th-valley.com
              <br />
              Operating hours: 10:00-16:00, Monday-Friday, excluding public
              holidays
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>8.</span>Failure to
                provide Personal Information <br />
                Some services are unavailable if you do not enter the items
                required for the Services.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>9.</span>Acquisition of
                Personal Information by methods not easily recognizable by
                Individuals
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>FVC may produce
                figures and statistical data, etc., from profiles and other
                information in a form that does not identify the specific Job
                Applicant. <br />
                FVC may also use such data without any restrictions (including,
                but not limited to, proposals to Recruiting Companies and market
                surveys).
                <br />
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>FVC may use
                Cookie and JavaScript technologies to obtain (a) attribute
                information that cannot identify individuals, such as age, sex,
                occupation or <br />
                residential area, among information provided by Job Applicants
                at the time of membership registration or (b) activity record
                (accessed URL, contents <br />
                thereof, the order of reference etc.) of Job Applicants on the
                website. However, no Personal Information is included in the
                Cookie and activity record.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>FVC has no
                restrictions on the use of information that cannot identify
                individuals obtained in accordance with the preceding item, such
                as the <br />
                attribute information and action record.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>10.</span>
                Indemnification
                <br />
                In the event of either of the following, FVC shall not assume
                any responsibility for the acquisition of Personal Information
                by a third party:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>a member
                himself or herself discloses Personal Information to a specific
                company using the function of the Services or any other means;
                or
                <br />
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>a specific
                individual is identified unexpectedly based on registered
                contents other than the information identifying such individual.
              </span>
            </p>
          </div>
          <h4>1.4 Refusal of Membership Registration</h4>
          <div>
            <p className={styles.textNormal}>
              In the event of any of the following, FVC may, at its discretion,
              refuse the application of the applicants for membership
              registration.
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>If the User
                does not agree to this ToC;
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>If the User
                makes an application for registration with false information;
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>If the User has
                been subject to termination of registration for having violated
                this ToC or any other terms of use in the past;
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>4.</span>If the User is
                a member or affiliate of an Anti-social Force; or
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>5.</span>If FVC
                determines that, as a result of the examination conducted in
                response to the application, the application is inappropriate or
                otherwise it is determined to be inappropriate.
              </span>
            </p>
          </div>
          <h4>1.5 Users’ Environment</h4>
          <p className={styles.textNormal}>
            Users shall, at their own responsibility and expense, appropriately
            maintain personal computers, other communication equipment and
            communication methods necessary for using this System. Users shall,
            subject to their own usage environment, take security measures, such
            as prevention of unauthorized access and information leaks. FVC
            shall not be involved or responsible in any way for Users’ usage
            environment.
          </p>
          <h4>1.6 Damages</h4>
          <p className={styles.textNormal}>
            In the event any User breaches this ToC and causes any damage to FVC
            or any third party, such User shall be liable to compensate FVC or
            any third party for any and all damages, direct or indirect.
          </p>
          <h4>1.7 Change in System Functions, etc.</h4>
          <p className={styles.textNormal}>
            FVC may change, suspend or terminate all or part of the
            functionality of Connect Job System for any reason without prior
            notice to Users.
          </p>
          <h4>1.8 Amendment</h4>
          <p className={styles.textNormal}>
            Users agree in advance that FVC may optionally add or change the
            functions of the Services or may suspend or terminate the Services
            under unavoidable circumstances. In the event that Users use the
            Services after any amendment to this ToC or to any additional
            provisions, such amendment shall be a part of the agreement between
            FVC and Users. Any User who does not consent to the amendment should
            discontinue the use of the Services.
          </p>
          <h4>1.9 Suspension of Use due to Maintenance, etc.</h4>
          <div>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>In the event of
                any of the following, FVC may temporarily suspend the operation
                of the System without prior notice to or approval of Users, and
                Users hereby approve in advance:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅰ.</span>Maintenance of
                servers related to Connect Job System, modification of
                specifications of Connect Job System, or repair of system
                defects, etc.;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅱ.</span>When a natural
                disaster or other emergency occurs or is likely to occur, or
                when the operation of Connect Job System becomes difficult or
                impossible due to revision or enactment of laws and regulations;
                or
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅲ.</span>In the event
                FVC determines it is necessary to temporarily suspend the
                operation of the System due to unavoidable circumstances.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>FVC shall not
                be responsible for damages to Users or any third parties arising
                from the suspension of the operation of the Connect Job System
                as set forth in this article, nor shall it return any fees or
                otherwise.
              </span>
            </p>
          </div>
          <h4>
            1.10 Deletion of Information after Termination of Membership
            Registration
          </h4>
          <p className={styles.textNormal}>
            In the event any User ceases to be a Connect Job member due to the
            termination of registration or for any other reason, such User shall
            agree that any and all registered information on the System will be
            deleted and the contents thereof will not be confirmed any more.
            Provided, however, that FVC shall not be obliged to delete any
            information.
          </p>
          <h4>1.11 Prohibitions on Users</h4>
          <div>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>When using the
                Services or information made available through the Services,
                Users shall comply with regulations in the countries and regions
                in which such information is used and FVC shall not be
                responsible for any violation of regulations by Users.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>When using the
                Services, the following acts (including acts to induce them and
                preparatory acts thereof) shall be prohibited:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅰ.</span>Acts in
                violation of any statute, this ToC or any additional provisions;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅱ.</span>Acts in
                violation of public order and morals;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅲ.</span>Acts that
                infringe FVC’s or any third party's rights;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅳ.</span>Harassment,
                slander, net stoking, encouragement of discrimination and other
                inconvenient actions to other Users;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅴ.</span>Conduct for
                profit-making purposes such as sales, advertising, solicitation,
                membership solicitation, etc. (excluding those acknowledged by
                FVC), conduct for the purpose of encountering or dating with
                strangers or other sex, and any other conduct that uses the
                Services for purposes other than the intended purposes;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅵ.</span>Any act to
                destroy or interfere with the functioning of software, hardware,
                servers, or networks of FVC or any third party;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅶ.</span>Conduct that
                involves the unauthorized collection of personal information,
                registration information, and usage history of other users,
                disclosure of collected information to third parties, or use
                such information for hiring activities, headhunting, or sales
                activities other than the Services;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅷ.</span>Acts of using
                the Services using accounts of other Users;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅸ.</span>Transferring or
                lending his/her own account to a third party or disclosing the
                passwords or his/her account to a third party;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅹ.</span>Attempt to
                reverse engineer or extract the source code of the software
                included in the Services;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅺ.</span>Acts that
                directly or indirectly benefit Anti-Social Forces through the
                use of the Service; and
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅻ.</span>Acts such as
                illegally manipulating the Services or preventing other Users
                from making voluntary and reasonable choices by using automated
                programs such as bots.
              </span>
            </p>
          </div>
          <h4>1.12 Measures against Violations, etc.</h4>
          <p className={styles.textNormal}>
            FVC shall be entitled to delete the data, content, and accounts of
            Users and to discontinue the provision of the Services to Users
            without prior notice in the following cases. In addition, if Users
            have more than one account registered, similar measures may be taken
            for all accounts:
            <span className={styles.tableListKana}>
              <span className={styles.tableListStyle}>ⅰ.</span>When FVC
              determines that a User has violated or is likely to violate these
              regulations or any additional applicable provisions;
            </span>
            <span className={styles.tableListKana}>
              <span className={styles.tableListStyle}>ⅱ.</span>In the event of
              any delay in the payment of the amount payable to FVC or in the
              event the use of credit cards or bank accounts designated as the
              payment method is suspended;
            </span>
            <span className={styles.tableListKana}>
              <span className={styles.tableListStyle}>ⅲ.</span>In the event that
              FVC determines that User’s credit is impaired including the case
              where bankruptcy, civil rehabilitation, corporate reorganization,
              special liquidation or other petition for bankruptcy proceedings
              has arisen with respect to such User;
            </span>
            <span className={styles.tableListKana}>
              <span className={styles.tableListStyle}>ⅳ.</span>If the account is
              registered or used by any Anti-Social Forces or its members or
              related parties or if FVC determines that such use is likely to
              occur;
            </span>
            <span className={styles.tableListKana}>
              <span className={styles.tableListStyle}>ⅴ.</span>When the User has
              not used his or her account for one year or more; or
            </span>
            <span className={styles.tableListKana}>
              <span className={styles.tableListStyle}>ⅵ.</span>When FVC
              determines that it is difficult to continue the contractual
              relationship with the User, including when the relationship of
              trust with the User is lost.
            </span>
          </p>
          <h4>1.13 Elimination of Anti-Social Forces</h4>
          <div>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Users represent
                and warrant the following matters both at present and in the
                future:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅰ.</span>The User is not
                an organized crime group or its related organizations, or other
                antisocial organizations or groups as defined in (a) the "Act on
                Prevention of Unjust Acts by Organized Crime Group Members"
                (hereinafter referred to as "<b>Anti-Social Forces</b>");
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅱ.</span>The User does
                not use any Anti-Social Forces or do not act in the same manner;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅲ.</span>No funds or
                facilities are provided to and no convenience is provided to any
                Anti-Social Forces. No relationship with any Anti-Social Forces
                other than those listed in the preceding items is subject to
                social criticism;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅳ.</span>The User does
                not defame, interfere with business, make unreasonable demands,
                or engage in similar acts by using Anti-Social Forces; and
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅴ.</span>The officers
                and employees of the User are not members of any Anti-Social
                Forces.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>In the event
                any violation of any of the provisions set forth in each item of
                the preceding paragraph is discovered, the User shall
                immediately report such fact to FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>In the event it
                becomes clear that any User falls under any one of the above
                items in Paragraph 1, FVC may terminate any and all agreements
                with such User without notice. Provided, however, that FVC shall
                not be liable to compensate Users for damages incurred as a
                result of the termination pursuant to this article, and Users
                must compensate FVC for damages in the event of any damage to
                FVC.
              </span>
            </p>
          </div>
          <h4>1.14 Contact Information</h4>
          <div>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Users will
                contact FVC regarding the Services by sending an inquiry form or
                in a manner specified by FVC at the appropriate location on the
                website operated by FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>FVC shall
                notify Users of the Services by posting or uploading such
                information on the website operated by FVC at the appropriate
                location or in any other manner deemed appropriate by FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>Users shall use
                the Services upon agreeing that FVC may send advertising or
                promotional materials relating to FVC or FVC business partners
                to the Users' e-mail addresses.
              </span>
            </p>
          </div>
          <h4>1.15 Governing Law and Jurisdiction</h4>
          <p className={styles.textNormal}>
            This ToC shall be governed by and construed in accordance with the
            laws of Japan. The Tokyo District Court or the Tokyo Summary Court
            shall have exclusive jurisdiction for the first instance over any
            and all disputes arising in connection with this ToC.
          </p>
          <h4>1.16 Consultation</h4>
          <p className={styles.textNormal}>
            In the event of any doubtful point arising with regard to any matter
            not stipulated in this ToC or with regard to the interpretation of
            any of the provisions of this ToC, Recruiting Companies and FVC
            shall consult with each other in good faith and resolve such
            dispute.
          </p>
          <h4>1.17 Supplementary Provisions</h4>
          <p className={styles.textNormal}>
            This ToC shall be applicable on and after October 2, 2018.
          </p>
          <h3>2 Individual Policies</h3>
          <p className={styles.textNormal}>
            When using the following individual services, each of the following
            provisions shall apply:
          </p>
          <h4>2.1 Connect Job for Candidate</h4>
          <div>
            <p className={styles.textNormal}>
              <b>2.1.1 License</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>FVC’s License
                to Job Applicants
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>FVC grants to
                Job Applicants the use of the Services to the extent specified
                by FVC;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>FVC owns the
                rights to all contents and services provided by FVC within the
                Services, and FVC will not license Job Applicants to use any
                patents, utility model rights, design rights, trademarks,
                copyrights, proprietary know-how, and any other intellectual
                property rights (hereinafter referred to simply as "
                <b>IP Rights</b>");
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>Job Applicant
                may not reproduce, transmit, transfer, lend, adapt or otherwise
                use the contents of the Services in any manner;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iv.</span>FVC shall not
                grant to Job Applicants the right to sublicense the Services;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>v.</span>In the event
                Job Applicant loses his or her membership status due to the
                termination of registration or for any other reason, the right
                to use the Services granted by FVC to such Job Applicant shall
                be extinguished; and
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>vi.</span>FVC may change
                the validity term of the rights to use the Services granted to
                Job Applicants at any time.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>Job Applicants’
                License to FVC
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>FVC may use or
                license to any third party personal information registered by
                Job Applicants (such as CVs, profiles, project reports, images
                and videos, hereinafter referred to as “<b>Profiles</b>”) to the
                extent necessary for the following purposes:
              </span>
              <span className={styles.tableListDot}>
                <span className={styles.tableListStyle}>・</span>Smooth
                provision and use of the Services;
              </span>
              <span className={styles.tableListDot}>
                <span className={styles.tableListStyle}>・</span>Construction,
                improvement, maintenance and improvement of the Services; and
              </span>
              <span className={styles.tableListDot}>
                <span className={styles.tableListStyle}>・</span>Other matters
                related thereto.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>When using
                personal information and Profiles registered by Job Applicants,
                FVC may hide part of the information or the name of the
                information. For example, in order to operate the Services and
                provide them smoothly, Job Applicants shall approve that
                Recruiting Companies can use the Profiles after selecting the
                necessary information.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.1.2 Management of Membership Accounts</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Job Applicant
                shall retain one member's account, password, registered e-mail
                address, etc., respectively (hereinafter collectively referred
                to as "<b>Password(s)</b>") per Job Applicant. One or more
                persons may not have more than one Password and one or more
                persons may not jointly hold one Password.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>Job Applicant
                shall be responsible for the management of Passwords under any
                circumstances.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>Under no
                circumstances may Job Applicant assign, loan, sell, or pledge
                the membership account to a third party.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>4.</span>The provisions
                of above items 1, 2 and 3 of this article shall not apply to
                those approved separately by FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>5.</span>Job Applicant
                shall be liable for any damage caused by inadequate management
                of Passwords, errors in use, or the use by a third party. FVC
                shall not be liable for any reason whatsoever.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>6.</span>In the event
                that Passwords or the like are known to a third party or are
                likely to be used by a third party, Job Applicants shall
                immediately notify FVC thereof and comply with any FVC
                instructions (if any).
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.1.3 Personal Information on Recruiting Activities</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>After becoming
                a member of the Services, Job Applicants shall submit personal
                information necessary for job-seeking activities through the use
                of the Services at their own discretion and on their own
                responsibility within the scope of the posting or upload
                standards set by FVC (hereinafter referred to as "
                <b>Profiles</b>").
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>Job Applicants
                agree that no personal information (addresses, e-mail addresses,
                telephone numbers, etc.) of others may be entered in Profiles,
                and that any personal information included in Profiles may be
                deleted or modified by FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>Upon Job
                Applicants’ submission of Profiles, they will be accessible to
                Recruiting Companies. In the event of any change in the
                Profiles, Job Applicant shall immediately make a correction
                thereof.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>4.</span>Job Applicants
                who post or upload Profiles shall ensure to FVC that the
                truthfulness and accuracy of such information and that such
                information does not infringe the rights of any third party. In
                the event of any dispute with any third party, Job Applicants
                shall resolve such dispute at their own expense and
                responsibility and shall cause no inconvenience or damage to
                FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>5.</span>FVC shall be
                entitled to take the following actions in the event FVC deems it
                necessary for the operation of the Services, for example, in the
                event that Profiles violate the posting or uploading standards
                or are found to be contrary to facts, or in the event that Job
                Applicants have not used the Services properly. FVC shall not be
                liable for any damage whatsoever caused thereby.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>Request
                voluntary deletion or correction of Profiles;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>Change the
                scope of disclosure of Profiles or making them unavailable
                (closed to the public);
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>Remove all or
                part of the registered information without prior notice; or
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iv.</span>Free deletion
                of files posted or uploaded by Job Applicants.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>6.</span>In the event
                that Job Applicant submits Profiles, he or she agrees in advance
                that FVC will use such Profiles to the extent necessary for the
                management and operation of the Services.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>7.</span>Job Applicants
                shall acknowledge that FVC is not obliged to retain information
                such as Profiles posted by Job Applicants using the Services and
                shall take responsibility for backing up the necessary
                information from time to time.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.1.4 Providing Information and Questionnaires</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Providing
                Information
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>FVC shall be
                entitled to notify Job Applicants of the new system functions,
                distribute advertisements, distribute e-mail magazines,
                communicate clerical or administrative matters related to the
                operation of the Services, and otherwise provide information to
                Job Applicants.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>In the event
                that Job Applicant notifies FVC in advance or thereafter the
                fact that he or she does not wish to receive information, FVC
                shall not provide relative information except when necessary for
                the Services.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>FVC may
                delete the e-mail address of Job Applicant from the e-mail
                recipient in the event that an error notification has been
                received more than a certain number of times, or a complaint has
                been received from a third party, whether or not Job Applicant
                wishes to receive the information.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>Implementation
                of Questionnaires, etc.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>After Job
                Applicant ceases to be a Connect Job member, FVC may conduct
                questionnaires about the Services and their use, including the
                status of application, job offers, and job changes.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>In case of the
                preceding item, Job Applicants shall provide information,
                opinions, etc., at their own responsibilities, and shall assure
                the truthfulness and accuracy of the information, opinions,
                etc., they provide to FVC.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>FVC shall use
                or grant a license to a third party the results of the
                questionnaires, etc., set forth in the preceding item without
                the prior consent of Job Applicant to the extent necessary for
                the operation of the Services.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.1.5 Indemnification/Waiver</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Job Applicant
                shall use the Services on his/her own responsibility, and FVC
                shall not be responsible for any and all acts performed using
                the Services and the results thereof. Provided, however, that
                this shall not apply in the event that damage is caused to Job
                Applicant due to reasons attributable to FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>Damage arising
                from the management, representation and disclosure of job offers
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅰ</span>FVC may exclude
                or delete job offers from the website for any reason or for no
                reason, and shall not be liable for any damage arising from the
                exclusion or deletion of job offers.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅱ</span>FVC does not
                manage or control any information on job offers, job offerings,
                or the words, behavior, or behavior of Recruiting Companies or
                Recruiting Companies themselves, and does not guarantee the
                legality, morality, reliability, accuracy or availability of
                such information and assumes no responsibility whatsoever for
                such information. Job Applicant shall accept this and use the
                Services at his/her own responsibility.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅲ</span>Connect Job
                System refers to Profiles and, with using AI (artificial
                intelligence), provides Job Applicants with the name of
                recommendable Recruiting Companies that are found as compatible
                or provides Recruiting Companies with the name of recommendable
                Job Applicants. FVC shall not be liable in any way for any
                damage incurred by Job Applicants due to our presentation of or
                our failure to present candidates to Recruiting Companies.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅳ</span>The Services do
                not guarantee any interviews or employment for Job Applicants.
                FVC shall not be liable in any way for any failure by Job
                Applicants to be interviewed or obtain a job, or to be employed.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅴ</span>FVC does not
                guarantee that technical inaccuracies, typographical errors or
                faults will not occur with respect to the contents of the
                Services, and does not assume any responsibility with respect to
                such technical inaccuracies, typographical errors or faults.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅵ</span>FVC does not
                guarantee the legality, morality, reliability or accuracy of the
                content of the external websites, such as advertisements posted
                on the Services, and assumes no responsibility for the lack of
                such legality, morality, reliability or accuracy of the external
                websites.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>Disputes
                between Job Applicants and third parties
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅰ</span>FVC shall not be
                involved in any dispute between Job Applicants and any third
                party, such as (a) any dispute arising out of the intermediation
                of individual employment contracts, etc., with regard to job
                information, (b) any dispute arising in the course of its
                contract, or (c) in the event that Recruiting Companies misuse
                any information including the personal information of Job
                Applicants.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅱ</span>FVC shall not be
                responsible for any dispute, etc., between and/or among Job
                Applicants and other Job Applicants, Recruiting Companies or
                other third parties arising out of the use of the Services,
                including the following cases, and Job Applicant shall settle
                such dispute at his/her own responsibility and expense:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>&nbsp;(a)</span>When Job
                Applicant defames others;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>&nbsp;(b)</span>When Job
                Applicant infringes another person's right to privacy;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>&nbsp;(c)</span>When Job
                Applicant discloses personal information of a third party
                without authorization;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>&nbsp;(d)</span>When Job
                Applicant has committed an act in violation of the Copyright
                Act; and
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>&nbsp;(e)</span>Any
                other cases where Job Applicant infringes upon the rights of
                others.
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅲ</span>FVC shall not be
                responsible for the interaction between or among Job Applicants,
                such as contacting Job Applicants outside of the Services.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>4.</span>FVC shall not
                be liable for any damage arising out of or in connection with
                the following matters unless there is a reason attributable to
                FVC:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅰ</span>Job Applicant
                has used or was unable to use the Services;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅱ</span>Job Applicant
                has carried out transactions through the Services and has spent
                expenses to obtain information or substitute services;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅲ</span>Unauthorized
                access to transmission or communication by Job Applicants, data,
                or unauthorized modification thereof;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅳ</span>Remarks,
                transmission or conduct by a third party within the Services; or
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ⅴ</span>Any other
                matters relating to the Service or information provided by FVC
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>5.</span>Scope of
                Compensation <br />
                FVC shall assume liability for damages up to the amount of
                damages directly and actually incurred by each Job Applicant. In
                the event this ToU or other terms of use falls under the
                category of a consumer contract as set forth in paragraph 3 of
                Article 2 of the Consumer Contract Act (Act No. 61 of 2000) and
                FVC is liable for damages due to a default or tort, FVC shall
                not assume liability for damages arising from special
                circumstances (including cases in which damages are foreseen or
                foreseeable) except when there is willful misconduct or gross
                negligence on the part of FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.1.6 Termination of Membership Registration</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Termination of
                Registration by Job Applicant <br />
                If Job Applicant desires to terminate the registration of
                Connect Job member, such Job Applicant shall apply to FVC for
                termination of the registration in the manner prescribed by FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>Termination of
                Registration by FVC <br />
                In the event that Job Applicant falls under any of the following
                items, FVC may, at its discretion, impose compulsory termination
                of registration, delete all or part of information such as
                Profiles, and change the scope of disclosure. FVC shall not be
                liable for any damage whatsoever caused thereby:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>When it becomes
                clear that Job Applicant did not satisfy the membership
                standards set by FVC at the time of membership registration;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>In the event
                of Job Applicants’ breach of this ToC or any other terms of use;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>If Job
                Applicant provides or registers false information;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iv.</span>If Job
                Applicant engages in conducts that adversely affects Recruiting
                Companies, FVC or a third party, in inappropriate conducts (such
                as slander, complaints, or discriminatory remarks) or in
                conducts that impair reputation or reputation);
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>v.</span>When an act
                that leads to an offense has been committed;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>vi.</span>If Job
                Applicant engages in an act that violates laws, regulations, or
                public order and morals;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>vii.</span>In the event
                of any conduct that interferes with the operation of the
                Services or other services of FVC;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>viii.</span>If Job
                Applicant fails to log in to the System for more than one (1)
                year after the membership registration; or
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ix.</span>Otherwise if
                FVC determines inappropriate.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.1.7 Waiver of Class Action</b> <br />
              Job Applicants may not sue FVC as plaintiffs or groups in class
              action or participate as FVC counterparties in any form of class
              action against FVC in connection with the use of the website.
            </p>
          </div>
          <h4>2.2 Connect Job</h4>
          <div>
            <p className={styles.textNormal}>
              Connect Job is a function of Connect Job for Candidate and is a
              job-seeking support for individuals seeking jobs using FVC career
              consultants (hereinafter referred to as "<b>Connect Job Agent</b>
              ").
            </p>
            <p className={styles.textNormal}>
              <b>2.2.1 Subject Users of Connect Job</b> <br />
              Connect Job is available to Job Applicants of all individuals with
              Connect Job accounts.
            </p>
            <p className={styles.textNormal}>
              <b>2.2.2 Application for Connect Job</b> <br />
              Job Applicants may use the Connect Job upon consent to this ToU.
            </p>
            <p className={styles.textNormal}>
              <b>2.2.3 Suspension of Connect Job</b> <br />
              Job Applicants may suspend the use of the Connect Job at any time
              in accordance with the procedures prescribed by FVC.
            </p>
            <p className={styles.textNormal}>
              <b>
                2.2.4 Acceptance of Job Placement Support Activities by Connect
                Job Agent
              </b>
              <br />
              On the Connect Job website and via e-mail to individuals, Connect
              Job Agent provides information on various job information and
              events hosted by FVC, provides information on job information and
              events for specific Recruiting Companies entrusted by such
              Companies and requests for questionnaire surveys, and conducts
              interviews and counseling through telephone and online
              communication tools. As this affects the rights of Job Applicants,
              Job Applicants shall edit their Profiles and apply for various
              applications by themselves.
            </p>
          </div>
          <h4>2.3 Connect Job for Employer</h4>
          <div>
            <p className={styles.textNormal}>
              <b>2.3.1 Recruiting Companies’ Accounts</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Recruiting
                Companies shall have one account and password respectively per
                company. Unless specifically authorized by FVC, one Company may
                not hold more than one account or password respectively and one
                or more Companies may not jointly hold one account and password
                respectively.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>Recruiting
                Companies are fully responsible for the use, modification and
                management of account and passwords granted by FVC. Unless
                otherwise agreed by Recruiting Companies and FVC, Recruiting
                Companies may not use, lend, or pledge their account and
                passwords to third parties.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>If the Services
                are used with the account and password granted to Recruiting
                Companies, even if they are used by a third party, it shall be
                regarded as being used by the Recruiting Companies themselves,
                and such Recruiting Companies shall assume all responsibility
                for the use thereof for any reason. Provided, however, that this
                provision shall not apply where such liability is attributable
                to FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.2 Application for Use</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>After
                registering as a member, when Recruiting Companies have
                consented without reservation to all of the provisions of this
                ToC, privacy policy and Connect Job additional provisions
                (including precautions stated in the application form, etc.),
                and FVC has notified the Recruiting Company that FVC accepts the
                application after the specified contract review, then a contract
                for the use of the Connect Job for Employer shall be concluded
                between FVC and the Recruiting Company (hereinafter referred to
                as “<b>CJE Contract</b>”) and the Recruiting Company may
                commence the use of the Connect Job for Employer.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>(a) If FVC
                receives an application for the use of the Connect Job for
                Employer from Users, (b) when the User applies for a fee-based
                plan or (c) when the User's period of use for a certain period
                has expired, then FVC shall review the contract with the User in
                accordance with the specified standards set by FVC. In reviewing
                the contract, FVC may request inquiries about the contents of
                the business or the provision or presentation of the required
                documents.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>The above
                contract review standards are subject to change in accordance
                with revisions to laws and regulations, the situation of Users'
                use or social conditions, etc. The contract review standards
                have not been published. Please be informed that FVC will not be
                able to respond to inquiries about the details and results of
                the review.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.3 Fee</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Recruiting
                Companies shall pay the prescribed fee for the Services within
                the specified time limit set by FVC in the manner specified by
                FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>If any User
                fails to pay the fee by the due date, FVC shall be entitled to
                charge a late payment charge of 14.6% per annum for the period
                from the day following the due date until the payment is made.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>FVC may, in
                addition to fees, collect taxes (including but not limited to
                consumption taxes) required to be collected and paid to the tax
                authorities in accordance with the laws and regulations,
                depending on the rate or amount of taxes applicable from time to
                time.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>4.</span>FVC shall
                determine whether or not consumption tax is paid in terms of
                domestic consumption by referring to the address notified by
                Recruiting Companies at the time of application for use, and the
                User shall be responsible for any problems in the collection of
                consumption tax due to an error in the address notified.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.4 Non-Refundable Fees</b> <br />
              If the posting or upload under the Services terminates during the
              posting period due to termination of the contract with Recruiting
              Companies concerning the use of CJE Contract or for any other
              reason, FVC shall not return any fees received from Recruiting
              Companies. Unless otherwise provided, Recruiting Companies shall
              be liable to FVC for the payment of incomplete or unpaid fees.
            </p>
            <p className={styles.textNormal}>
              <b>2.3.5 Copyright</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Unless
                otherwise provided in this ToC or CJE Contract, IP Rights such
                as copyrights and other proprietary rights to the information
                (including the aggregate thereof) provided by FVC through the
                Services shall belong to FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>IP Rights
                (including rights stipulated in Articles 27 and 28 of the
                Copyright Act) concerning the contents (including information,
                documents, photographs, images, images, and software, etc.)
                included in the job information belong to FVC, except for those
                previously held by Recruiting Companies, and Recruiting
                Companies shall not exercise the moral rights of the author.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.6 Confidentiality</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Recruiting
                Companies and FVC shall not, without prior written approval, use
                any information (hereinafter collectively referred to as "
                <b>Confidential Information</b>") or personal information of the
                other party that comes to their knowledge in connection with the
                Services and shall not divulge such information to any third
                party (excluding subcontractors stipulated in this ToC), for any
                purpose other than the original purpose of employment screening,
                etc. Provided, however, that information that falls under any
                one of the following items shall be excluded from the
                Confidential Information:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>Information
                that was already in the possession or public domain at the time
                of disclosure as well as information that was made public
                through no fault of the party receiving the Confidential
                Information after disclosure (hereinafter referred to as "
                <b>Receiving Party</b>"); and
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>Information
                rightfully obtained by Receiving Party from a third party
                without the obligation of confidentiality.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>The provisions
                of this article shall survive the termination of posting or
                uploading.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.7 Disclosure and Use of Job Information, etc.</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Notwithstanding
                the provisions of the preceding article, if Recruiting Companies
                post job information on the Services operated by FVC based on an
                application, such Recruiting Companies shall agree in advance
                that the job information may be posted or uploaded on the portal
                site, etc., of a third party that is affiliated with FVC in any
                respective form.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>FVC may (a)
                compile and analyze corporate information, job information, page
                views, and other records of use provided by Job Applicants in
                the Services, (b) process such information so that individuals
                cannot be identified and distinguished, (c) prepare statistical
                data, etc., and (d) make use of these data without any
                restrictions.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.8 Obligations of Recruiting Companies</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>Recruiting
                Companies shall promptly respond to questions, applications,
                registrations and other communications from Job Applicants
                through the Services.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>In the event
                that an application is made through the Services for the job
                information listed in the Service, Recruiting Companies shall
                immediately and explicitly notify the Job Applicant of the
                results of the selection or whether it is accepted or not.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>Unless prior
                written approval is obtained from FVC, Recruiting Companies
                shall not reproduce, publish, transmit, distribute, transfer,
                lend, translate, adapt, license, reprint, or reuse content in
                which FVC has IP Rights.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>4.</span>In the event
                that Recruiting Companies violate the preceding paragraph, FVC
                shall have the right to prohibit the posting of information,
                reproduction, reproduction, or other use of the content.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>5.</span>When Recruiting
                Companies provide FVC with information such as photographs,
                logos, and documents used for the posted information, they shall
                guarantee to FVC that the IP Rights and any other rights of
                third parties will not be infringed, and that the content of the
                posted information will not be contrary to the facts.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>6.</span>If there is any
                change in the name, address or the place to which the invoice is
                sent, Recruiting Companies shall promptly notify FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>7.</span>When using the
                Services or any information made available through the Services,
                Recruiting Companies shall comply with the regulations of the
                country or region in which it is used, and FVC shall not be
                responsible for any violations of the regulations by Recruiting
                Companies.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>8.</span>In preparing a
                job offering card, Recruiting Companies shall ensure that the
                contents thereof are not contrary to public policy and morals,
                are not anti-social, and are not discriminatory, and shall
                comply with the laws and regulations related to each industry.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>9.</span>Recruiting
                Companies shall clearly indicate the contents of business,
                wages, working hours, and other working conditions (hereinafter
                referred to as the "Contents of Business") to be engaged in and
                shall comply with the following:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>The Contents of
                Business shall not be exaggerated;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>With regard to
                working hours: the starting and finishing times, working hours
                in excess of the prescribed working hours, rest periods, days
                off, and the existence or absence of a discretionary work
                system, etc. shall be clearly indicated;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>With regard
                to wages: matters concerning the form of wages, basic wages,
                fixed allowances, commutation allowances, and salary increases
                shall be clearly indicated. In addition, when employing a fixed
                overtime allowance, the calculation method (limited to clarify
                the fixed overtime and the amount), the amount of basic wages
                excluding the fixed overtime allowance, the payment of extra
                wages for overtime work in excess of fixed overtime, work on
                days off, and late-night work, etc., shall be clearly indicated;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iv.</span>If a part of
                the Contents of Business and other matters is indicated
                separately for unavoidable reasons, a statement to that effect
                must be clearly indicated;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>v.</span>Limit the level
                and scope of work to the extent possible for the understanding
                of candidates;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>vi.</span>Indicate in as
                concrete and detailed a manner as possible, including the
                details of the workplace environment;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>vii.</span>If there is a
                possibility that the Contents of Business prescribed may differ
                from the actual contents of work to be engaged in at the time of
                the execution of the labor contract, the contents to that effect
                shall be clearly indicated. If the actual contents of business
                differ from the Contents of Business already indicated, the
                candidates shall be notified immediately; and
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>viii.</span>Indicate
                both the Contents of Business during the probationary period and
                after the completion of the probationary period, if they differ.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.9 Questionnaire</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>FVC may conduct
                questionnaires on the Services and their use during or at the
                time of the execution of the contract with Recruiting Companies.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>In the case of
                the preceding paragraph, Recruiting Companies shall provide
                information, opinions, etc., at their own responsibilities, and
                shall assure the truthfulness and accuracy of the information,
                opinions, etc., they provide to FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>FVC may use or
                license to a third party the results of the questionnaire set
                forth in the preceding paragraph to the extent necessary for the
                operation of the Services without the prior approval of
                Recruiting Companies.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.10 Termination of Upload</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>If Recruiting
                Companies wish to terminate CJE Contract, they shall apply as
                such to FVC in the manner prescribed by FVC.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>If Recruiting
                Companies fall under any of the following conditions, FVC may
                immediately suspend the posting or terminate CJE Contract
                without prior notice, and all Recruiting Companies’ payment
                obligations for the fees related to the Services shall
                immediately become due and payable:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>If Recruiting
                Companies breach any of its obligations under this ToC or CJE
                Contract;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>When it has
                been found that false information has been notified in the
                contents of the publication;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>In the event
                a draft or check is dishonored or payment is suspended;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iv.</span>In the event
                of an application for attachment, provisional attachment,
                provisional disposition, or auction, or disposition for failure
                to pay taxes or other disposition by public authority;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>v.</span>In the event of
                commencement of bankruptcy proceedings, civil rehabilitation
                proceedings, corporate reorganization proceedings, or special
                liquidation and the like;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>vi.</span>If a
                substantial change in the management entity or capital structure
                causes or is likely to cause interference with the smooth
                operation of FVC's business operations;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>vii.</span>In the event
                of a violation of laws and regulations or public order and
                morals that makes the continuance of posting or uploading
                impossible;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>viii.</span>Where FVC's
                reputation or reputation is defamed or is likely to be defamed
                in connection with the use of the Services by Recruiting
                Companies;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ix.</span>When there are
                grounds for FVC to determine that the methods or manner of using
                the Services of Recruiting Companies are outside the purpose of
                the Services, and such Recruiting Companies do not respond to
                the demand for correction after a reasonable period of time has
                been set; or
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>x.</span>If FVC
                determines that it is, or it is likely to be, difficult to
                continue posting.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.11 Automatic Renewal</b> <br />
              CJE Contracts will be automatically renewed upon expiration of the
              initial term unless otherwise specified. In order to refuse to
              renew the contract, the contract termination procedure (procedures
              for refusal of renewal) prescribed by FVC must be carried out in
              advance. Please note that if the contract is automatically renewed
              as a result of failure to follow the procedures for terminating
              the contract (refusal to renew procedures), the fee corresponding
              to the renewal period will accrue.
            </p>
            <p className={styles.textNormal}>
              <b>2.3.12 Indemnification/Waiver</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>FVC shall not
                warrant that there are any of the following items and shall not
                be liable for any damage arising from the absence of any of
                these reasons:
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>i.</span>Legality,
                morality, morality, reliability, accuracy, usefulness and
                availability of Profiles submitted by Job Applicants and
                certainty of recruitment;
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>ii.</span>No technical
                inaccuracies or typographical errors with respect to the
                contents of the Services and no faults or defects shall arise;
                and
              </span>
              <span className={styles.tableListKana}>
                <span className={styles.tableListStyle}>iii.</span>Provision of
                the Services in the event of natural disasters, network
                failures, or other force majeure
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>In the event
                that a dispute arises between or among Recruiting Companies and
                Job Applicants, another Recruiting Companies, or any other third
                party in connection with the provision or use of the Services,
                FVC shall not in any way be involved or liable in any such
                dispute.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>In the event
                that Recruiting Companies receive a complaint from a third party
                or a dispute arises with a third party in connection with the
                Services, such Recruiting Companies shall promptly notify FVC of
                the complaint and settle it or such dispute at the cost and
                responsibility of the Recruiting Companies and report the
                progress and results to FVC. FVC is not in any way involved or
                liable for the settlement of any such disputes.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>4.</span>In the event
                that FVC receives a complaint from a third party or a dispute
                arises with a third party in connection with the use of the
                Services by Recruiting Companies, the Recruiting Companies shall
                compensate FVC for any amount or other damages for which it is
                forced to pay and FVC shall not assume any liability whatsoever.
              </span>
            </p>
            <p className={styles.textNormal}>
              <b>2.3.13 Damages</b>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>1.</span>In addition to
                the case of Article 1.10 hereof, in the event Recruiting
                Companies fall under any of the conditions set forth in Article
                2.3.10 (2) hereof or causes damage to FVC in connection with the
                use of the Services, the Recruiting Companies shall be liable to
                FVC for any and all damages, either directly or indirectly.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>2.</span>FVC shall
                compensate for any damage to Recruiting Companies due to willful
                misconduct or gross negligence of FVC made in the course of
                providing the Services, including the breach of indemnification
                provisions herein.
              </span>
            </p>
            <p className={styles.textNormal}>
              <span className={styles.tableListNumber}>
                <span className={styles.tableListStyle}>3.</span>In the event
                FVC is liable for damages pursuant to the preceding paragraph or
                the law, the scope of damages to be compensated shall be limited
                to the ordinary damages actually incurred by each Recruiting
                Company (excluding any extraordinary damages, or lost profits).
                In such a case, the amount of damages to be compensated shall be
                limited to the total amount of the fee actually paid by the
                Recruiting Company to FVC by the time of the damage (in the
                event the contract period is less than one year, limited to the
                duration of the contract period).
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const headerType = "normal";
export default withAuth(withLayout(TermOfUse, headerType), false);
