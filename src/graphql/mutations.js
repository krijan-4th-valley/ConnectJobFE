/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const updateCandidate = /* GraphQL */ `
  mutation UpdateCandidate(
    $BhRestToken: String!
    $candidateId: ID!
    $data: String!
    $subID: String!
  ) {
    updateCandidate(
      BhRestToken: $BhRestToken
      candidateId: $candidateId
      data: $data
      subID: $subID
    ) {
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
export const updateCandidatePhnxDb = /* GraphQL */ `
  mutation UpdateCandidatePhnxDb(
    $guid: String!
    $data: String!
    $subID: String!
  ) {
    updateCandidatePhnxDb(guid: $guid, data: $data, subID: $subID) {
      guid
      __typename
    }
  }
`;
export const createCandidatePhnxDb = /* GraphQL */ `
  mutation CreateCandidatePhnxDb(
    $guid: String!
    $subID: String!
    $data: String!
    $dormant: String!
  ) {
    createCandidatePhnxDb(
      guid: $guid
      subID: $subID
      data: $data
      dormant: $dormant
    ) {
      guid
      __typename
    }
  }
`;
export const createJobSubmission = /* GraphQL */ `
  mutation CreateJobSubmission(
    $BhRestToken: String!
    $data: String!
    $subID: String!
  ) {
    createJobSubmission(BhRestToken: $BhRestToken, data: $data, subID: $subID) {
      id
      candidate
      jobOrder
      status
      dateAdded
      __typename
    }
  }
`;
export const putFile = /* GraphQL */ `
  mutation PutFile(
    $BhRestToken: String!
    $entityType: String!
    $entityId: Int!
    $data: String!
    $subID: String!
  ) {
    putFile(
      BhRestToken: $BhRestToken
      entityType: $entityType
      entityId: $entityId
      data: $data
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
export const putFilePhnxDb = /* GraphQL */ `
  mutation PutFilePhnxDb(
    $guid: String!
    $fileTypeId: Int!
    $fileName: String!
    $fileContent: String!
    $subID: String!
  ) {
    putFilePhnxDb(
      guid: $guid
      fileTypeId: $fileTypeId
      fileName: $fileName
      fileContent: $fileContent
      subID: $subID
    ) {
      guid
      url
      __typename
    }
  }
`;
export const updateCandOnboardingStatus = /* GraphQL */ `
  mutation UpdateCandOnboardingStatus($guid: String!, $subID: String!) {
    updateCandOnboardingStatus(guid: $guid, subID: $subID) {
      guid
      onboardingComplete
      __typename
    }
  }
`;
export const deleteFile = /* GraphQL */ `
  mutation DeleteFile(
    $BhRestToken: String!
    $entityType: String!
    $entityId: String!
    $fileId: String!
  ) {
    deleteFile(
      BhRestToken: $BhRestToken
      entityType: $entityType
      entityId: $entityId
      fileId: $fileId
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
export const deleteFilePhnxDb = /* GraphQL */ `
  mutation DeleteFilePhnxDb(
    $guid: String!
    $fileTypeId: Int!
    $subID: String!
  ) {
    deleteFilePhnxDb(guid: $guid, fileTypeId: $fileTypeId, subID: $subID) {
      guid
      url
      __typename
    }
  }
`;
export const createCandidateBH = /* GraphQL */ `
  mutation CreateCandidateBH(
    $subID: String!
    $email: String!
    $BhRestToken: String!
  ) {
    createCandidateBH(subID: $subID, email: $email, BhRestToken: $BhRestToken) {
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
