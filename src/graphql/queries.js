/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getCandLoginData = /* GraphQL */ `
  query GetCandLoginData($subId: String!) {
    getCandLoginData(subId: $subId) {
      guid
      is_dormant
      is_onboarded
      __typename
    }
  }
`;
export const getCandidateBySub = /* GraphQL */ `
  query GetCandidateBySub($BhRestToken: String!, $fields: String!) {
    getCandidateBySub(BhRestToken: $BhRestToken, fields: $fields) {
      id
      middleName
      firstName
      lastName
      customText9
      gender
      dateOfBirth
      degreeList
      email
      email2
      mobile
      customText23
      customText6
      customText8
      customText10
      customTextBlock2
      occupation
      companyName
      employeeType
      salaryLow
      customTextBlock4
      customText20
      customText1
      customText7
      customDate1
      type
      salary
      employmentPreference
      customText17
      customText31
      customText40
      customTextBlock7
      customInt10
      customInt11
      customTextBlock9
      customTextBlock8
      customTextBlock10
      customText25
      name
      customText24
      customText32
      customText27
      customText26
      customInt3
      customText11
      customText19
      customText28
      customText37
      customText12
      customText34
      customTextBlock1
      customText21
      customText3
      customDate2
      customText4
      customText15
      customText16
      customText33
      customTextBlock5
      customTextBlock6
      CustomComponent1
      CustomComponent2
      CustomComponent3
      dateAvailable
      customText36
      customInt4
      customInt12
      customInt16
      customInt13
      customInt5
      customInt6
      customInt7
      customInt8
      customInt9
      customText22
      __typename
    }
  }
`;
export const getCandidate = /* GraphQL */ `
  query GetCandidate($BhRestToken: String!, $fields: String!, $id: String!) {
    getCandidate(BhRestToken: $BhRestToken, fields: $fields, id: $id) {
      id
      middleName
      firstName
      lastName
      customText9
      gender
      dateOfBirth
      degreeList
      email
      email2
      mobile
      customText23
      customText6
      customText8
      customText10
      customTextBlock2
      occupation
      companyName
      employeeType
      salaryLow
      customTextBlock4
      customText20
      customText1
      customText7
      customDate1
      type
      salary
      employmentPreference
      customText17
      customText31
      customText40
      customTextBlock7
      customInt10
      customInt11
      customTextBlock9
      customTextBlock8
      customTextBlock10
      customText25
      name
      customText24
      customText32
      customText27
      customText26
      customInt3
      customText11
      customText19
      customText28
      customText37
      customText12
      customText34
      customTextBlock1
      customText21
      customText3
      customDate2
      customText4
      customText15
      customText16
      customText33
      customTextBlock5
      customTextBlock6
      CustomComponent1
      CustomComponent2
      CustomComponent3
      dateAvailable
      customText36
      customInt4
      customInt12
      customInt16
      customInt13
      customInt5
      customInt6
      customInt7
      customInt8
      customInt9
      customText22
      __typename
    }
  }
`;
export const listJobSubmission = /* GraphQL */ `
  query ListJobSubmission(
    $BhRestToken: String!
    $fields: String!
    $orderBy: String
    $count: Int
    $subId: String!
    $where: String!
  ) {
    listJobSubmission(
      BhRestToken: $BhRestToken
      fields: $fields
      orderBy: $orderBy
      count: $count
      subId: $subId
      where: $where
    ) {
      id
      candidate
      jobOrder
      status
      dateAdded
      __typename
    }
  }
`;
export const getJobOrder = /* GraphQL */ `
  query GetJobOrder($BhRestToken: String!, $fields: String!, $id: String!) {
    getJobOrder(BhRestToken: $BhRestToken, fields: $fields, id: $id) {
      id
      employmentType
      customText6
      customText7
      isOpen
      description
      title
      customText10
      customText18
      customText19
      customText1
      customTextBlock3
      benefits
      customTextBlock5
      startDate
      dateEnd
      travelRequirements
      customTextBlock1
      customText15
      customText8
      customText9
      customText12
      customText13
      customTextBlock4
      customText25
      customText21
      customText24
      customText40
      customText20
      customText22
      customText23
      customTextBlock2
      customInt2
      customText11
      correlatedCustomTextBlock1
      correlatedCustomTextBlock2
      customText5
      __typename
    }
  }
`;
export const listJobOrder = /* GraphQL */ `
  query ListJobOrder(
    $BhRestToken: String!
    $where: String
    $fields: String!
    $orderBy: String
    $count: Int
  ) {
    listJobOrder(
      BhRestToken: $BhRestToken
      where: $where
      fields: $fields
      orderBy: $orderBy
      count: $count
    ) {
      id
      employmentType
      customText6
      customText7
      isOpen
      description
      title
      customText10
      customText18
      customText19
      customText1
      customTextBlock3
      benefits
      customTextBlock5
      startDate
      dateEnd
      travelRequirements
      customTextBlock1
      customText15
      customText8
      customText9
      customText12
      customText13
      customTextBlock4
      customText25
      customText21
      customText24
      customText40
      customText20
      customText22
      customText23
      customTextBlock2
      customInt2
      customText11
      correlatedCustomTextBlock1
      correlatedCustomTextBlock2
      customText5
      __typename
    }
  }
`;
export const searchJobOrder = /* GraphQL */ `
  query SearchJobOrder(
    $BhRestToken: String!
    $where: String!
    $fields: String!
    $orderBy: String
    $count: Int
  ) {
    searchJobOrder(
      BhRestToken: $BhRestToken
      where: $where
      fields: $fields
      orderBy: $orderBy
      count: $count
    ) {
      id
      employmentType
      customText6
      customText7
      isOpen
      description
      title
      customText10
      customText18
      customText19
      customText1
      customTextBlock3
      benefits
      customTextBlock5
      startDate
      dateEnd
      travelRequirements
      customTextBlock1
      customText15
      customText8
      customText9
      customText12
      customText13
      customTextBlock4
      customText25
      customText21
      customText24
      customText40
      customText20
      customText22
      customText23
      customTextBlock2
      customInt2
      customText11
      correlatedCustomTextBlock1
      correlatedCustomTextBlock2
      customText5
      __typename
    }
  }
`;
export const listOptionsMasterDb = /* GraphQL */ `
  query ListOptionsMasterDb($types: String!, $lang: String!) {
    listOptionsMasterDb(types: $types, lang: $lang) {
      type
      items
      __typename
    }
  }
`;
export const listEntityFiles = /* GraphQL */ `
  query ListEntityFiles(
    $BhRestToken: String!
    $entityType: String!
    $entityId: String!
    $fileType: String!
    $subID: String
  ) {
    listEntityFiles(
      BhRestToken: $BhRestToken
      entityType: $entityType
      entityId: $entityId
      fileType: $fileType
      subID: $subID
    ) {
      id
      fileExtension
      name
      contentType
      type
      fileSize
      fileContent
      __typename
    }
  }
`;
export const getCandOnboardingStatus = /* GraphQL */ `
  query GetCandOnboardingStatus($guid: String!) {
    getCandOnboardingStatus(guid: $guid) {
      guid
      onboardingComplete
      __typename
    }
  }
`;
export const getCandidateGuid = /* GraphQL */ `
  query GetCandidateGuid($candidateSub: String!) {
    getCandidateGuid(candidateSub: $candidateSub) {
      guid
      __typename
    }
  }
`;
export const isCandidateExists = /* GraphQL */ `
  query IsCandidateExists($guid: String!) {
    isCandidateExists(guid: $guid) {
      isExists
      __typename
    }
  }
`;
