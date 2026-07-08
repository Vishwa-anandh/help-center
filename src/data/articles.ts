export interface HelpArticle {
  id: number;
  slug: string;
  categoryId: string;
  title: string;
  excerpt?: string;
  content: string;
  steps?: {
    title: string;
    action: string;
    image?: string | string[];
  }[];
  tags?: string[];
  isPopular?: boolean;
  readTime?: string;
}

export interface HelpCategory {
  id: string;
  title: string;
  description?: string;
}

export const helpCategories: HelpCategory[] = [
  {
    "id": "getting-started",
    "title": "Get started with the platform"
  },
  {
    "id": "user-management",
    "title": "User Management"
  },
  {
    "id": "profile-management",
    "title": "Profile Management"
  },
  {
    "id": "role-management",
    "title": "Role Management"
  },
  {
    "id": "risk-simulation",
    "title": "Risk & Simulation"
  },
  {
    "id": "workflows",
    "title": "Workflows & Approvals"
  },
  {
    "id": "firefighter-access",
    "title": "Firefighter Access"
  },
  {
    "id": "audit-logs",
    "title": "Audit & Logs"
  },
  {
    "id": "sox-compliance",
    "title": "SOX Compliance"
  },
  {
    "id": "sap-systems",
    "title": "SAP Systems"
  }
];

export const helpArticles: HelpArticle[] = [
  {
    "id": 1001,
    "slug": "login",
    "categoryId": "getting-started",
    "title": "Sign in securely into the Matrix vault",
    "excerpt": "This document outlines the step-by-step process for securely logging into the Matrix vault.",
    "content": "This document outlines the step-by-step process for securely logging into the Matrix vault. 1. Enter Email Address. 2. Enter Password. 3. Submit Credentials. 4. Two-Factor Authentication (OTP).",
    "steps": [
      {
        "title": "Enter Email Address",
        "action": "On the login page, enter your registered email address into the Email field. *(Note: Credentials in screenshots are securely blurred).* ",
        "image": "/images/articles/1001-login/login_01_email.png"
      },
      {
        "title": "Enter Password",
        "action": "Enter your secure password into the Password field.",
        "image": "/images/articles/1001-login/login_02_password.png"
      },
      {
        "title": "Submit Credentials",
        "action": "Click the **Sign In / Verify** button to submit your credentials to the system.",
        "image": "/images/articles/1001-login/login_03_submit.png"
      },
      {
        "title": "Two-Factor Authentication (Otp)",
        "action": "A 6-digit OTP code has been sent to your registered email. Check your inbox and enter the code into the verification field to complete the login process and access your dashboard."
      }
    ]
  },
  {
    "id": 1002,
    "slug": "how-to-create-a-new-sap-user",
    "title": "How to Create a New SAP User",
    "excerpt": "Learn how to how to create a new sap user.",
    "content": "# How to Create a New SAP User\r\n\r\n---\r\nStep 1: Open SAP Users\r\n\r\nNavigate to\r\n\r\nAccess Control → Users\r\n\r\nand click\r\n\r\nNew User\r\n\r\n.\r\n\r\n![image6.png](/images/articles/1002-how-to-create-a-new-sap-user/image6.png)\r\n\r\n![image7.png](/images/articles/1002-how-to-create-a-new-sap-user/image7.png)\r\n\r\n---\r\nStep 2: Select the Target System\r\n\r\nChoose the SAP system where the user should be created, then click\r\n\r\nNext\r\n\r\n.\r\n\r\n![image8.png](/images/articles/1002-how-to-create-a-new-sap-user/image8.png)\r\n\r\n---\r\nStep 3: Enter User Details\r\n\r\nProvide the required user information such as\r\n\r\nUsername, Client, Name, User Type, Password, Validity\r\n\r\n, and other mandatory fields, then click\r\n\r\nNext\r\n\r\n.\r\n\r\n![image9.png](/images/articles/1002-how-to-create-a-new-sap-user/image9.png)\r\n\r\n---\r\nStep 4: Assign Roles\r\n\r\nSearch and select the required SAP role(s), specify the role validity period if required, and click\r\n\r\nNext\r\n\r\n.\r\n\r\n![imagea.png](/images/articles/1002-how-to-create-a-new-sap-user/imagea.png)\r\n\r\n---\r\nStep 5: Assign Profiles (Optional)\r\n\r\nSearch and assign the required SAP profile(s). This step is optional. Click\r\n\r\nNext\r\n\r\nto proceed to SoD Analysis.\r\n\r\n![imageb.png](/images/articles/1002-how-to-create-a-new-sap-user/imageb.png)\r\n\r\n---\r\nStep 6: Review SoD Analysis\r\n\r\nReview the\r\n\r\nSoD\r\n\r\nanalysis results before\r\n\r\nproceeding\r\n\r\n. If any\r\n\r\nSoD\r\n\r\nconflicts are detected, acknowledge the conflict by selecting the acknowledgement checkbox and click\r\n\r\nProceed to Confirm\r\n\r\n.\r\n\r\n![imagec.png](/images/articles/1002-how-to-create-a-new-sap-user/imagec.png)\r\n\r\n![imaged.png](/images/articles/1002-how-to-create-a-new-sap-user/imaged.png)\r\n\r\nNote: The user cannot be created until the\r\n\r\nSoD\r\n\r\nanalysis is\r\n\r\ncompleted,\r\n\r\nand any detected conflicts are acknowledged.\r\n\r\n---\r\nStep 7: Confirm and Create the User\r\n\r\nReview the\r\n\r\nuser's\r\n\r\ndetails, assigned roles, and profiles. Click\r\n\r\nCreate\r\n\r\nUser\r\n\r\nto\r\n\r\nsubmit\r\n\r\nthe\r\n\r\nuser's\r\n\r\ncreation request.\r\n\r\n![imagee.png](/images/articles/1002-how-to-create-a-new-sap-user/imagee.png)\r\n\r\n---\r\nStep 8: Click\r\n\r\nDownload Report\r\n\r\nto download the\r\n\r\nSAP User Creation Report\r\n\r\n.\r\n\r\n![imagef.png](/images/articles/1002-how-to-create-a-new-sap-user/imagef.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open SAP Users",
        "action": "Open SAP Users Navigate to Access Control → Users and click New User .",
        "image": [
          "/images/articles/1002-how-to-create-a-new-sap-user/image6.png",
          "/images/articles/1002-how-to-create-a-new-sap-user/image7.png"
        ]
      },
      {
        "title": "Select Target System",
        "action": "Select the Target System Choose the SAP system where the user should be created, then click Next .",
        "image": [
          "/images/articles/1002-how-to-create-a-new-sap-user/image8.png"
        ]
      },
      {
        "title": "Enter User Details",
        "action": "Enter User Details Provide the required user information such as Username, Client, Name, User Type, Password, Validity , and other mandatory fields, then click Next .",
        "image": [
          "/images/articles/1002-how-to-create-a-new-sap-user/image9.png"
        ]
      },
      {
        "title": "Assign Roles Search",
        "action": "Assign Roles Search and select the required SAP role(s), specify the role validity period if required, and click Next .",
        "image": [
          "/images/articles/1002-how-to-create-a-new-sap-user/imagea.png"
        ]
      },
      {
        "title": "Assign Profiles (Optional)",
        "action": "Assign Profiles (Optional) Search and assign the required SAP profile(s). This step is optional. Click Next to proceed to SoD Analysis.",
        "image": [
          "/images/articles/1002-how-to-create-a-new-sap-user/imageb.png"
        ]
      },
      {
        "title": "Review SoD Analysis",
        "action": "Review SoD Analysis Review the SoD analysis results before proceeding . If any SoD conflicts are detected, acknowledge the conflict by selecting the acknowledgement checkbox and click Proceed to Confirm . Note: The user cannot be created until the SoD analysis is completed, and any detected conflicts are acknowledged.",
        "image": [
          "/images/articles/1002-how-to-create-a-new-sap-user/imagec.png",
          "/images/articles/1002-how-to-create-a-new-sap-user/imaged.png"
        ]
      },
      {
        "title": "Confirm Create User",
        "action": "Confirm and Create the User Review the user's details, assigned roles, and profiles. Click Create User to submit the user's creation request.",
        "image": [
          "/images/articles/1002-how-to-create-a-new-sap-user/imagee.png"
        ]
      },
      {
        "title": "Click Download Report",
        "action": "Click Download Report to download the SAP User Creation Report .",
        "image": [
          "/images/articles/1002-how-to-create-a-new-sap-user/imagef.png"
        ]
      }
    ]
  },
  {
    "id": 1003,
    "slug": "how-to-assign-a-role-profile-manager",
    "title": "How to Assign a Role/Profile Manager",
    "excerpt": "Learn how to how to assign a role/profile manager.",
    "content": "# How to Assign a Role/Profile Manager\r\n\r\n---\r\nStep 1: Open Approver Management\r\n\r\nNav\r\n\r\nigate to\r\n\r\nGovernance → Approver Management\r\n\r\n.\r\n\r\n![image58.png](/images/articles/1003-how-to-assign-a-role-profile-manager/image58.png)\r\n\r\n---\r\nStep 2: Search the Role or Profile\r\n\r\nSearch for the required\r\n\r\nRole\r\n\r\nor\r\n\r\nProfile\r\n\r\nthat needs a manager assignment.\r\n\r\n![image59.png](/images/articles/1003-how-to-assign-a-role-profile-manager/image59.png)\r\n\r\n![image5a.png](/images/articles/1003-how-to-assign-a-role-profile-manager/image5a.png)\r\n\r\n---\r\nStep 3: Assign the Manager\r\n\r\nC\r\n\r\nlick\r\n\r\nAssign\r\n\r\n, select the appropriate\r\n\r\nRole/Profile Manager\r\n\r\n, and click\r\n\r\nAssign\r\n\r\nto save the assignment.\r\n\r\n![image5b.png](/images/articles/1003-how-to-assign-a-role-profile-manager/image5b.png)\r\n\r\n![image5c.png](/images/articles/1003-how-to-assign-a-role-profile-manager/image5c.png)\r\n\r\nNote:\r\n\r\n(Optional)\r\n\r\nEnable\r\n\r\nSet as Escalation Approver if th\r\n\r\ne manager should handle escalated approval requests.\r\n\r\n![image5d.png](/images/articles/1003-how-to-assign-a-role-profile-manager/image5d.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Approver Management",
        "action": "Open Approver Management Nav igate to Governance → Approver Management .",
        "image": [
          "/images/articles/1003-how-to-assign-a-role-profile-manager/image58.png"
        ]
      },
      {
        "title": "Search Role Profile",
        "action": "Search the Role or Profile Search for the required Role or Profile that needs a manager assignment.",
        "image": [
          "/images/articles/1003-how-to-assign-a-role-profile-manager/image59.png",
          "/images/articles/1003-how-to-assign-a-role-profile-manager/image5a.png"
        ]
      },
      {
        "title": "Assign Manager C",
        "action": "Assign the Manager C lick Assign , select the appropriate Role/Profile Manager , and click Assign to save the assignment. Note: (Optional) Enable Set as Escalation Approver if th e manager should handle escalated approval requests.",
        "image": [
          "/images/articles/1003-how-to-assign-a-role-profile-manager/image5b.png",
          "/images/articles/1003-how-to-assign-a-role-profile-manager/image5c.png",
          "/images/articles/1003-how-to-assign-a-role-profile-manager/image5d.png"
        ]
      }
    ]
  },
  {
    "id": 1004,
    "slug": "how-to-assign-profiles",
    "title": "How to Assign Profiles",
    "excerpt": "Learn how to how to assign profiles.",
    "content": "# How to Assign Profiles\r\n\r\n---\r\nStep 1: Open Assign Profiles\r\n\r\nNavigate to the\r\n\r\nActions\r\n\r\ntab and select\r\n\r\nAssign Profiles\r\n\r\n.\r\n\r\n![image1b.png](/images/articles/1004-how-to-assign-profiles/image1b.png)\r\n\r\n---\r\nStep 2: Select User and Profile\r\n\r\nSearch and select the required\r\n\r\nSAP User\r\n\r\n, then choose the\r\n\r\nSAP Profile\r\n\r\nto be assigned.\r\n\r\n![image1c.png](/images/articles/1004-how-to-assign-profiles/image1c.png)\r\n\r\n![image1d.png](/images/articles/1004-how-to-assign-profiles/image1d.png)\r\n\r\n---\r\nStep 3: Specify Profile Validity\r\n\r\nSet the\r\n\r\nValidity Period\r\n\r\nfor the selected profile and click\r\n\r\nNext\r\n\r\nto proceed to\r\n\r\nSoD Analysis\r\n\r\n.\r\n\r\n![image1e.png](/images/articles/1004-how-to-assign-profiles/image1e.png)\r\n\r\n---\r\nStep 4: Review SoD Analysis\r\n\r\nReview the\r\n\r\nSoD Analysis\r\n\r\nresults before proceeding. If any\r\n\r\nSoD Conflicts\r\n\r\nare detected,\r\n\r\nAcknowledge\r\n\r\nthe conflict by selecting the acknowledgement checkbox.\r\n\r\n![image1f.png](/images/articles/1004-how-to-assign-profiles/image1f.png)\r\n\r\nThe\r\n\r\nProfile Assignment\r\n\r\nprocess cannot continue until the\r\n\r\nSoD\r\n\r\nAnalysis\r\n\r\nis\r\n\r\ncompleted,\r\n\r\nand all detected conflicts have been acknowledged. Once completed, click\r\n\r\nNext\r\n\r\n---\r\nStep 5: Confirm the Assignment\r\n\r\nReview the assignment details and click\r\n\r\nSubmit Request\r\n\r\nto submit the\r\n\r\nprofile assignment\r\n\r\nrequest.\r\n\r\n![image20.png](/images/articles/1004-how-to-assign-profiles/image20.png)\r\n\r\n![image21.png](/images/articles/1004-how-to-assign-profiles/image21.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Assign Profiles",
        "action": "Open Assign Profiles Navigate to the Actions tab and select Assign Profiles .",
        "image": [
          "/images/articles/1004-how-to-assign-profiles/image1b.png"
        ]
      },
      {
        "title": "Select User Profile",
        "action": "Select User and Profile Search and select the required SAP User , then choose the SAP Profile to be assigned.",
        "image": [
          "/images/articles/1004-how-to-assign-profiles/image1c.png",
          "/images/articles/1004-how-to-assign-profiles/image1d.png"
        ]
      },
      {
        "title": "Specify Profile Validity",
        "action": "Specify Profile Validity Set the Validity Period for the selected profile and click Next to proceed to SoD Analysis .",
        "image": [
          "/images/articles/1004-how-to-assign-profiles/image1e.png"
        ]
      },
      {
        "title": "Review SoD Analysis",
        "action": "Review SoD Analysis Review the SoD Analysis results before proceeding. If any SoD Conflicts are detected, Acknowledge the conflict by selecting the acknowledgement checkbox. The Profile Assignment process cannot continue until the SoD Analysis is completed, and all detected conflicts have been acknowledged. Once completed, click Next",
        "image": [
          "/images/articles/1004-how-to-assign-profiles/image1f.png"
        ]
      },
      {
        "title": "Confirm Assignment Review",
        "action": "Confirm the Assignment Review the assignment details and click Submit Request to submit the profile assignment request.",
        "image": [
          "/images/articles/1004-how-to-assign-profiles/image20.png",
          "/images/articles/1004-how-to-assign-profiles/image21.png"
        ]
      }
    ]
  },
  {
    "id": 1005,
    "slug": "how-to-assign-roles-in-roles-tab",
    "title": "How to Assign Roles in “Roles” Tab",
    "excerpt": "Learn how to how to assign roles in “roles” tab.",
    "content": "# How to Assign Roles in “Roles” Tab\r\n\r\n---\r\nStep 1: Open the Role Assignment Window\r\n\r\nIn the\r\n\r\nRoles\r\n\r\ntab, click\r\n\r\nAssign\r\n\r\nto open the role assignment window.\r\n\r\n![image28.png](/images/articles/1005-how-to-assign-roles-in-roles-tab/image28.png)\r\n\r\n---\r\nStep 2: Select User and Role\r\n\r\nSearch and select the required\r\n\r\nSAP User\r\n\r\n, then choose the\r\n\r\nSAP Role\r\n\r\nto be assigned.\r\n\r\n![image11.png](/images/articles/1005-how-to-assign-roles-in-roles-tab/image11.png)\r\n\r\n![image12.png](/images/articles/1005-how-to-assign-roles-in-roles-tab/image12.png)\r\n\r\n---\r\nStep 3: Specify Role Validity\r\n\r\nSet the\r\n\r\nValidity Period\r\n\r\nfor the selected role and click\r\n\r\nNext\r\n\r\nto proceed to\r\n\r\nSoD Analysis\r\n\r\n.\r\n\r\n![image13.png](/images/articles/1005-how-to-assign-roles-in-roles-tab/image13.png)\r\n\r\n---\r\nStep 4: Review SoD Analysis\r\n\r\nReview the\r\n\r\nSoD Analysis\r\n\r\nresults before proceeding. If any\r\n\r\nSoD Conflicts\r\n\r\nare detected,\r\n\r\nAcknowledge\r\n\r\nthe conflict by selecting the acknowledgement checkbox.\r\n\r\n![image14.png](/images/articles/1005-how-to-assign-roles-in-roles-tab/image14.png)\r\n\r\nThe\r\n\r\nRole Assignment\r\n\r\nprocess cannot continue until the\r\n\r\nSoD Analysis\r\n\r\nis completed, and all detected conflicts have been acknowledged. Once completed, click\r\n\r\nNext.\r\n\r\n---\r\nStep 5: Confirm the Assignment\r\n\r\nReview the assignment details and click\r\n\r\nSubmit Request\r\n\r\nto submit the role assignment request.\r\n\r\n![image15.png](/images/articles/1005-how-to-assign-roles-in-roles-tab/image15.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Role Assignment",
        "action": "Open the Role Assignment Window In the Roles tab, click Assign to open the role assignment window.",
        "image": [
          "/images/articles/1005-how-to-assign-roles-in-roles-tab/image28.png"
        ]
      },
      {
        "title": "Select User Role",
        "action": "Select User and Role Search and select the required SAP User , then choose the SAP Role to be assigned.",
        "image": [
          "/images/articles/1005-how-to-assign-roles-in-roles-tab/image11.png",
          "/images/articles/1005-how-to-assign-roles-in-roles-tab/image12.png"
        ]
      },
      {
        "title": "Specify Role Validity",
        "action": "Specify Role Validity Set the Validity Period for the selected role and click Next to proceed to SoD Analysis .",
        "image": [
          "/images/articles/1005-how-to-assign-roles-in-roles-tab/image13.png"
        ]
      },
      {
        "title": "Review SoD Analysis",
        "action": "Review SoD Analysis Review the SoD Analysis results before proceeding. If any SoD Conflicts are detected, Acknowledge the conflict by selecting the acknowledgement checkbox. The Role Assignment process cannot continue until the SoD Analysis is completed, and all detected conflicts have been acknowledged. Once completed, click Next.",
        "image": [
          "/images/articles/1005-how-to-assign-roles-in-roles-tab/image14.png"
        ]
      },
      {
        "title": "Confirm Assignment Review",
        "action": "Confirm the Assignment Review the assignment details and click Submit Request to submit the role assignment request.",
        "image": [
          "/images/articles/1005-how-to-assign-roles-in-roles-tab/image15.png"
        ]
      }
    ]
  },
  {
    "id": 1006,
    "slug": "how-to-assign-roles",
    "title": "How to Assign Roles",
    "excerpt": "Learn how to how to assign roles.",
    "content": "# How to Assign Roles\r\n\r\n---\r\nStep 1: Open Assign Roles\r\n\r\nNavigate to the\r\n\r\nActions\r\n\r\ntab and select\r\n\r\nAssign Roles\r\n\r\n.\r\n\r\n![image10.png](/images/articles/1006-how-to-assign-roles/image10.png)\r\n\r\n---\r\nStep 2: Select User and Role\r\n\r\nSearch and select the required\r\n\r\nSAP User\r\n\r\n, then choose the\r\n\r\nSAP Role\r\n\r\nto be assigned.\r\n\r\n![image11.png](/images/articles/1006-how-to-assign-roles/image11.png)\r\n\r\n![image12.png](/images/articles/1006-how-to-assign-roles/image12.png)\r\n\r\n---\r\nStep 3: Specify Role Validity\r\n\r\nSet the\r\n\r\nValidity Period\r\n\r\nfor the selected role and click\r\n\r\nNext\r\n\r\nto proceed to\r\n\r\nSoD Analysis\r\n\r\n.\r\n\r\n![image13.png](/images/articles/1006-how-to-assign-roles/image13.png)\r\n\r\n---\r\nStep 4: Review SoD Analysis\r\n\r\nReview the\r\n\r\nSoD Analysis\r\n\r\nresults before proceeding. If any\r\n\r\nSoD Conflicts\r\n\r\nare detected,\r\n\r\nAcknowledge\r\n\r\nthe conflict by selecting the acknowledgement checkbox.\r\n\r\n![image14.png](/images/articles/1006-how-to-assign-roles/image14.png)\r\n\r\nThe\r\n\r\nRole Assignment\r\n\r\nprocess cannot continue until the\r\n\r\nSoD\r\n\r\nAnalysis\r\n\r\nis\r\n\r\ncompleted,\r\n\r\nand all detected conflicts have been acknowledged. Once completed, click\r\n\r\nNext.\r\n\r\n---\r\nStep 5: Confirm the Assignment\r\n\r\nReview the assignment details and click\r\n\r\nSubmit Request\r\n\r\nto submit the role assignment request.\r\n\r\n![image15.png](/images/articles/1006-how-to-assign-roles/image15.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Assign Roles",
        "action": "Open Assign Roles Navigate to the Actions tab and select Assign Roles .",
        "image": [
          "/images/articles/1006-how-to-assign-roles/image10.png"
        ]
      },
      {
        "title": "Select User Role",
        "action": "Select User and Role Search and select the required SAP User , then choose the SAP Role to be assigned.",
        "image": [
          "/images/articles/1006-how-to-assign-roles/image11.png",
          "/images/articles/1006-how-to-assign-roles/image12.png"
        ]
      },
      {
        "title": "Specify Role Validity",
        "action": "Specify Role Validity Set the Validity Period for the selected role and click Next to proceed to SoD Analysis .",
        "image": [
          "/images/articles/1006-how-to-assign-roles/image13.png"
        ]
      },
      {
        "title": "Review SoD Analysis",
        "action": "Review SoD Analysis Review the SoD Analysis results before proceeding. If any SoD Conflicts are detected, Acknowledge the conflict by selecting the acknowledgement checkbox. The Role Assignment process cannot continue until the SoD Analysis is completed, and all detected conflicts have been acknowledged. Once completed, click Next.",
        "image": [
          "/images/articles/1006-how-to-assign-roles/image14.png"
        ]
      },
      {
        "title": "Confirm Assignment Review",
        "action": "Confirm the Assignment Review the assignment details and click Submit Request to submit the role assignment request.",
        "image": [
          "/images/articles/1006-how-to-assign-roles/image15.png"
        ]
      }
    ]
  },
  {
    "id": 1007,
    "slug": "how-to-assign-role-manager",
    "title": "How to Assign Role Manager",
    "excerpt": "Learn how to how to assign role manager.",
    "content": "# How to Assign Role Manager\r\n\r\n---\r\nStep 1: Open the role details page and review the role information, users, and authorization details.\r\n\r\n![image2a.png](/images/articles/1007-how-to-assign-role-manager/image2a.png)\r\n\r\n---\r\nStep 2: In the Role Managers section, click Assign Manager.\r\n\r\n![image2b.png](/images/articles/1007-how-to-assign-role-manager/image2b.png)\r\n\r\n---\r\nStep 3: Search for and select the user to be assigned as the Role Manager.\r\n\r\n![image2c.png](/images/articles/1007-how-to-assign-role-manager/image2c.png)\r\n\r\n---\r\nStep 4: Click Assign to save the Role Manager assignment.\r\n\r\n![image2d.png](/images/articles/1007-how-to-assign-role-manager/image2d.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Role Details",
        "action": "Open the role details page and review the role information, users, and authorization details.",
        "image": [
          "/images/articles/1007-how-to-assign-role-manager/image2a.png"
        ]
      },
      {
        "title": "Role Managers Section",
        "action": "In the Role Managers section, click Assign Manager.",
        "image": [
          "/images/articles/1007-how-to-assign-role-manager/image2b.png"
        ]
      },
      {
        "title": "Search Select User",
        "action": "Search for and select the user to be assigned as the Role Manager.",
        "image": [
          "/images/articles/1007-how-to-assign-role-manager/image2c.png"
        ]
      },
      {
        "title": "Click Assign Save",
        "action": "Click Assign to save the Role Manager assignment.",
        "image": [
          "/images/articles/1007-how-to-assign-role-manager/image2d.png"
        ]
      }
    ]
  },
  {
    "id": 1008,
    "slug": "how-to-compare-roles-and-analyze-sod-risks",
    "title": "How to Compare Roles and Analyze SoD Risks",
    "excerpt": "Learn how to how to compare roles and analyze sod risks.",
    "content": "# How to Compare Roles and Analyze SoD Risks\r\n\r\n---\r\nStep 1: Open Role Lens\r\n\r\nNavigate to\r\n\r\nAccess Control\r\n\r\n→\r\n\r\nRole Lens\r\n\r\nfrom the main menu.\r\n\r\n![image2e.png](/images/articles/1008-how-to-compare-roles-and-analyze-sod-risks/image2e.png)\r\n\r\n---\r\nStep 2: Start Role Comparison\r\n\r\nOn the\r\n\r\nRole Lens\r\n\r\nlanding page, review the module overview and click\r\n\r\nStart\r\n\r\nto begin comparing SAP roles.\r\n\r\n![image2f.png](/images/articles/1008-how-to-compare-roles-and-analyze-sod-risks/image2f.png)\r\n\r\n---\r\nStep 3: Select Roles\r\n\r\nSearch for the required\r\n\r\nSAP Roles\r\n\r\nin the\r\n\r\nRole Catalog\r\n\r\nand click the\r\n\r\n(+)\r\n\r\nicon to add them to the\r\n\r\nSelected Roles\r\n\r\nlist. You can compare\r\n\r\n2–100 roles\r\n\r\n. Once all required roles are selected, click\r\n\r\nCompare Roles\r\n\r\n.\r\n\r\n![image30.png](/images/articles/1008-how-to-compare-roles-and-analyze-sod-risks/image30.png)\r\n\r\n---\r\nStep 4: Review Comparison Results\r\n\r\nReview the comparison results for\r\n\r\nT-Codes\r\n\r\n,\r\n\r\nAuthorization Objects\r\n\r\n, and\r\n\r\nPermissions\r\n\r\n, including shared and unique permissions for each selected role. Use the respective tabs to switch between comparison views for a detailed analysis.\r\n\r\n---\r\nStep 5: Review SoD Conflict Analysis\r\n\r\nReview the\r\n\r\nSegregation of Duties (\r\n\r\nSoD\r\n\r\n) Conflict Analysis\r\n\r\nsection to\r\n\r\nidentify\r\n\r\nany potential\r\n\r\nSoD\r\n\r\nconflicts between the selected roles. If no conflicts are detected, the system displays\r\n\r\nNo\r\n\r\nSoD\r\n\r\nConflicts Detected\r\n\r\n.\r\n\r\n---\r\nStep 6: Export the Comparison Report\r\n\r\nClick\r\n\r\nView Report\r\n\r\nto review the detailed comparison report or\r\n\r\nCopy\r\n\r\nto copy the comparison URL for sharing. You can also click\r\n\r\nNew\r\n\r\nto start a new role comparison.\r\n\r\n![image31.png](/images/articles/1008-how-to-compare-roles-and-analyze-sod-risks/image31.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Role Lens",
        "action": "Open Role Lens Navigate to Access Control → Role Lens from the main menu.",
        "image": [
          "/images/articles/1008-how-to-compare-roles-and-analyze-sod-risks/image2e.png"
        ]
      },
      {
        "title": "Start Role Comparison",
        "action": "Start Role Comparison On the Role Lens landing page, review the module overview and click Start to begin comparing SAP roles.",
        "image": [
          "/images/articles/1008-how-to-compare-roles-and-analyze-sod-risks/image2f.png"
        ]
      },
      {
        "title": "Select Roles Search",
        "action": "Select Roles Search for the required SAP Roles in the Role Catalog and click the (+) icon to add them to the Selected Roles list. You can compare 2–100 roles . Once all required roles are selected, click Compare Roles .",
        "image": [
          "/images/articles/1008-how-to-compare-roles-and-analyze-sod-risks/image30.png"
        ]
      },
      {
        "title": "Review Comparison Results",
        "action": "Review Comparison Results Review the comparison results for T-Codes , Authorization Objects , and Permissions , including shared and unique permissions for each selected role. Use the respective tabs to switch between comparison views for a detailed analysis.",
        "image": []
      },
      {
        "title": "Review SoD Conflict",
        "action": "Review SoD Conflict Analysis Review the Segregation of Duties ( SoD ) Conflict Analysis section to identify any potential SoD conflicts between the selected roles. If no conflicts are detected, the system displays No SoD Conflicts Detected .",
        "image": []
      },
      {
        "title": "Export Comparison Report",
        "action": "Export the Comparison Report Click View Report to review the detailed comparison report or Copy to copy the comparison URL for sharing. You can also click New to start a new role comparison.",
        "image": [
          "/images/articles/1008-how-to-compare-roles-and-analyze-sod-risks/image31.png"
        ]
      }
    ]
  },
  {
    "id": 1009,
    "slug": "how-to-revoke-profiles",
    "title": "How to Revoke Profiles",
    "excerpt": "Learn how to how to revoke profiles.",
    "content": "# How to Revoke Profiles\r\n\r\n---\r\nStep 1: Open Revoke Profiles\r\n\r\nNavigate to the\r\n\r\nActions\r\n\r\ntab and select\r\n\r\nRevoke Profiles\r\n\r\n.\r\n\r\n![image22.png](/images/articles/1009-how-to-revoke-profiles/image22.png)\r\n\r\n---\r\nStep 2: Select User and Profile\r\n\r\nSearch and select the required\r\n\r\nSAP User\r\n\r\n, then choose the\r\n\r\nSAP Profile\r\n\r\nto be revoked.\r\n\r\n![image23.png](/images/articles/1009-how-to-revoke-profiles/image23.png)\r\n\r\n![image24.png](/images/articles/1009-how-to-revoke-profiles/image24.png)\r\n\r\n---\r\nStep 3: Review the Impact\r\n\r\nClick\r\n\r\nNext\r\n\r\nto review the\r\n\r\nimpact\r\n\r\nof revoking the selected profile.\r\n\r\n![image25.png](/images/articles/1009-how-to-revoke-profiles/image25.png)\r\n\r\n---\r\nStep 4: Submit\r\n\r\nthe Removal\r\n\r\nProvide the\r\n\r\nReason for Revocation\r\n\r\nand click\r\n\r\nSubmit Removal\r\n\r\nto submit the\r\n\r\nprofile revocation\r\n\r\nrequest.\r\n\r\n![image26.png](/images/articles/1009-how-to-revoke-profiles/image26.png)\r\n\r\n![image27.png](/images/articles/1009-how-to-revoke-profiles/image27.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Revoke Profiles",
        "action": "Open Revoke Profiles Navigate to the Actions tab and select Revoke Profiles .",
        "image": [
          "/images/articles/1009-how-to-revoke-profiles/image22.png"
        ]
      },
      {
        "title": "Select User Profile",
        "action": "Select User and Profile Search and select the required SAP User , then choose the SAP Profile to be revoked.",
        "image": [
          "/images/articles/1009-how-to-revoke-profiles/image23.png",
          "/images/articles/1009-how-to-revoke-profiles/image24.png"
        ]
      },
      {
        "title": "Review Impact Click",
        "action": "Review the Impact Click Next to review the impact of revoking the selected profile.",
        "image": [
          "/images/articles/1009-how-to-revoke-profiles/image25.png"
        ]
      },
      {
        "title": "Submit Removal Provide",
        "action": "Submit the Removal Provide the Reason for Revocation and click Submit Removal to submit the profile revocation request.",
        "image": [
          "/images/articles/1009-how-to-revoke-profiles/image26.png",
          "/images/articles/1009-how-to-revoke-profiles/image27.png"
        ]
      }
    ]
  },
  {
    "id": 1010,
    "slug": "how-to-revoke-roles-in-roles-tab",
    "title": "How to Revoke Roles in “Roles” Tab",
    "excerpt": "Learn how to how to revoke roles in “roles” tab.",
    "content": "# How to Revoke Roles in “Roles” Tab\r\n\r\n---\r\nStep 1: Open the Role Revocation Window\r\n\r\nIn the\r\n\r\nRoles\r\n\r\ntab, click\r\n\r\nRevoke\r\n\r\nto open the role revocation window.\r\n\r\n![image29.png](/images/articles/1010-how-to-revoke-roles-in-roles-tab/image29.png)\r\n\r\n---\r\nStep 2: Select User and Role\r\n\r\nSearch and select the required\r\n\r\nSAP User\r\n\r\n, then choose the\r\n\r\nSAP Role\r\n\r\nto be revoked.\r\n\r\n![image17.png](/images/articles/1010-how-to-revoke-roles-in-roles-tab/image17.png)\r\n\r\n![image18.png](/images/articles/1010-how-to-revoke-roles-in-roles-tab/image18.png)\r\n\r\n---\r\nStep 3: Review the Impact\r\n\r\nClick\r\n\r\nNext\r\n\r\nto review the\r\n\r\nimpact\r\n\r\nof revoking the selected role.\r\n\r\n![image19.png](/images/articles/1010-how-to-revoke-roles-in-roles-tab/image19.png)\r\n\r\n---\r\nStep 4: Submit the Removal\r\n\r\nProvide the\r\n\r\nReason for Revocation\r\n\r\nand click\r\n\r\nSubmit Removal\r\n\r\nto submit the role revocation request.\r\n\r\n![image1a.png](/images/articles/1010-how-to-revoke-roles-in-roles-tab/image1a.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Role Revocation",
        "action": "Open the Role Revocation Window In the Roles tab, click Revoke to open the role revocation window.",
        "image": [
          "/images/articles/1010-how-to-revoke-roles-in-roles-tab/image29.png"
        ]
      },
      {
        "title": "Select User Role",
        "action": "Select User and Role Search and select the required SAP User , then choose the SAP Role to be revoked.",
        "image": [
          "/images/articles/1010-how-to-revoke-roles-in-roles-tab/image17.png",
          "/images/articles/1010-how-to-revoke-roles-in-roles-tab/image18.png"
        ]
      },
      {
        "title": "Review Impact Click",
        "action": "Review the Impact Click Next to review the impact of revoking the selected role.",
        "image": [
          "/images/articles/1010-how-to-revoke-roles-in-roles-tab/image19.png"
        ]
      },
      {
        "title": "Submit Removal Provide",
        "action": "Submit the Removal Provide the Reason for Revocation and click Submit Removal to submit the role revocation request.",
        "image": [
          "/images/articles/1010-how-to-revoke-roles-in-roles-tab/image1a.png"
        ]
      }
    ]
  },
  {
    "id": 1011,
    "slug": "how-to-revoke-roles",
    "title": "How to Revoke Roles",
    "excerpt": "Learn how to how to revoke roles.",
    "content": "# How to Revoke Roles\r\n\r\n---\r\nStep 1: Open Revoke Roles\r\n\r\nNavigate to the\r\n\r\nActions\r\n\r\ntab and select\r\n\r\nRevoke Roles\r\n\r\n.\r\n\r\n![image16.png](/images/articles/1011-how-to-revoke-roles/image16.png)\r\n\r\n---\r\nStep 2: Select User and Role\r\n\r\nSearch and select the required\r\n\r\nSAP User\r\n\r\n, then choose the\r\n\r\nSAP Role\r\n\r\nto be revoked.\r\n\r\n![image17.png](/images/articles/1011-how-to-revoke-roles/image17.png)\r\n\r\n![image18.png](/images/articles/1011-how-to-revoke-roles/image18.png)\r\n\r\n---\r\nStep 3: Review the Impact\r\n\r\nClick\r\n\r\nNext\r\n\r\nto review the\r\n\r\nimpact\r\n\r\nof revoking the selected role.\r\n\r\n![image19.png](/images/articles/1011-how-to-revoke-roles/image19.png)\r\n\r\n---\r\nStep 4: Submit the Removal\r\n\r\nProvide the\r\n\r\nReason for Revocation\r\n\r\nand click\r\n\r\nSubmit Removal\r\n\r\nto submit the role revocation request.\r\n\r\n![image1a.png](/images/articles/1011-how-to-revoke-roles/image1a.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Revoke Roles",
        "action": "Open Revoke Roles Navigate to the Actions tab and select Revoke Roles .",
        "image": [
          "/images/articles/1011-how-to-revoke-roles/image16.png"
        ]
      },
      {
        "title": "Select User Role",
        "action": "Select User and Role Search and select the required SAP User , then choose the SAP Role to be revoked.",
        "image": [
          "/images/articles/1011-how-to-revoke-roles/image17.png",
          "/images/articles/1011-how-to-revoke-roles/image18.png"
        ]
      },
      {
        "title": "Review Impact Click",
        "action": "Review the Impact Click Next to review the impact of revoking the selected role.",
        "image": [
          "/images/articles/1011-how-to-revoke-roles/image19.png"
        ]
      },
      {
        "title": "Submit Removal Provide",
        "action": "Submit the Removal Provide the Reason for Revocation and click Submit Removal to submit the role revocation request.",
        "image": [
          "/images/articles/1011-how-to-revoke-roles/image1a.png"
        ]
      }
    ]
  },
  {
    "id": 1012,
    "slug": "how-to-simulate-role-changes-analyze-risks",
    "title": "How to Simulate Role Changes & Analyze Risks",
    "excerpt": "Learn how to how to simulate role changes & analyze risks.",
    "content": "# How to Simulate Role Changes & Analyze Risks\r\n\r\n---\r\nStep 1: Open Role Simulator\r\n\r\nFrom the\r\n\r\nAccess Control\r\n\r\nmenu, select\r\n\r\nSimulate\r\n\r\nto launch the Role Simulator.\r\n\r\n![image34.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image34.png)\r\n\r\n---\r\nStep 2: Select User\r\n\r\nSearch for and select the SAP user you want to simulate, then click\r\n\r\nContinue\r\n\r\n.\r\n\r\n![image35.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image35.png)\r\n\r\n---\r\nStep 3: Adjust Roles\r\n\r\nReview the user's current roles and add or remove roles from the Role Catalog. Once the required changes are staged, click\r\n\r\nContinue\r\n\r\n.\r\n\r\n![image36.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image36.png)\r\n\r\n---\r\nStep 4: Review & Run Simulation\r\n\r\nVerify the staged changes and the resulting role set, then click\r\n\r\nRun Simulation\r\n\r\nto analyze the impact before applying the changes.\r\n\r\n![image37.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image37.png)\r\n\r\n---\r\nStep 5: Simulation Processing\r\n\r\nThe simulator evaluates the proposed role changes, computes permission differences, checks for SoD violations, and generates the simulation report.\r\n\r\n![image38.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image38.png)\r\n\r\n---\r\nStep 6: Review Results\r\n\r\nReview the simulation summary and detected violations to evaluate the impact of the proposed role changes.\r\n\r\n![image39.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image39.png)\r\n\r\n---\r\nStep 7: Generate Report or Apply Changes\r\n\r\nGenerate the simulation report for documentation, or, if the results are acceptable, click\r\n\r\nAssign Roles\r\n\r\nto apply the staged role changes to SAP.\r\n\r\n![image3a.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3a.png)\r\n\r\nHow\r\n\r\nto Create and Validate a\r\n\r\nSoD\r\n\r\nRule in Risk Rule Builder\r\n\r\n---\r\nStep 1: Navigate to the\r\n\r\nGovernance\r\n\r\nmodule and open\r\n\r\nRisk Rule Builder\r\n\r\n.\r\n\r\n![image3b.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3b.png)\r\n\r\n---\r\nStep 2: Click\r\n\r\nNew Rule\r\n\r\nto launch the Rule creation panel.\r\n\r\n![image3c.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3c.png)\r\n\r\n---\r\nStep 3: Enter the required rule details and configure the rule using\r\n\r\none\r\n\r\nof the following methods:\r\n\r\nT-Code / Authorization Object Based\r\n\r\nProfile Based\r\n\r\nRole Based\r\n\r\n![image3d.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3d.png)\r\n\r\nNote:\r\n\r\nOnly one rule type can be selected and configured at a time.\r\n\r\n![image3e.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3e.png)\r\n\r\n---\r\nStep 4: After completing the configuration, click\r\n\r\nSave Rule\r\n\r\nand then select\r\n\r\nRun Scan\r\n\r\nto execute the rule against the available data.\r\n\r\n![image3f.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3f.png)\r\n\r\n---\r\nStep 5: Once the scan is complete, navigate to the\r\n\r\nappropriate\r\n\r\nUsers\r\n\r\ntab and open\r\n\r\nSoD\r\n\r\nAnalysis\r\n\r\n![image40.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image40.png)\r\n\r\n![image41.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image41.png)\r\n\r\n---\r\nStep 6: Review the identified\r\n\r\nSegregation of Duties (\r\n\r\nSoD\r\n\r\n) Violations\r\n\r\nto verify the rule behavior and assess any detected risks.\r\n\r\n![image42.png](/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image42.png)\r\n",
    "categoryId": "user-management",
    "steps": [
      {
        "title": "Open Role Simulator",
        "action": "Open Role Simulator From the Access Control menu, select Simulate to launch the Role Simulator.",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image34.png"
        ]
      },
      {
        "title": "Select User Search",
        "action": "Select User Search for and select the SAP user you want to simulate, then click Continue .",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image35.png"
        ]
      },
      {
        "title": "Adjust Roles Review",
        "action": "Adjust Roles Review the user's current roles and add or remove roles from the Role Catalog. Once the required changes are staged, click Continue .",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image36.png"
        ]
      },
      {
        "title": "Review & Run",
        "action": "Review & Run Simulation Verify the staged changes and the resulting role set, then click Run Simulation to analyze the impact before applying the changes.",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image37.png"
        ]
      },
      {
        "title": "Simulation Processing Simulator",
        "action": "Simulation Processing The simulator evaluates the proposed role changes, computes permission differences, checks for SoD violations, and generates the simulation report.",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image38.png"
        ]
      },
      {
        "title": "Review Results Review",
        "action": "Review Results Review the simulation summary and detected violations to evaluate the impact of the proposed role changes.",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image39.png"
        ]
      },
      {
        "title": "Generate Report Apply",
        "action": "Generate Report or Apply Changes Generate the simulation report for documentation, or, if the results are acceptable, click Assign Roles to apply the staged role changes to SAP. How to Create and Validate a SoD Rule in Risk Rule Builder",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3a.png"
        ]
      },
      {
        "title": "Navigate Governance Module",
        "action": "Navigate to the Governance module and open Risk Rule Builder .",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3b.png"
        ]
      },
      {
        "title": "Click New Rule",
        "action": "Click New Rule to launch the Rule creation panel.",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3c.png"
        ]
      },
      {
        "title": "Enter Required Rule",
        "action": "Enter the required rule details and configure the rule using one of the following methods: T-Code / Authorization Object Based Profile Based Role Based Note: Only one rule type can be selected and configured at a time.",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3d.png",
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3e.png"
        ]
      },
      {
        "title": "After Completing Configuration",
        "action": "After completing the configuration, click Save Rule and then select Run Scan to execute the rule against the available data.",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image3f.png"
        ]
      },
      {
        "title": "Once Scan Complete",
        "action": "Once the scan is complete, navigate to the appropriate Users tab and open SoD Analysis",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image40.png",
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image41.png"
        ]
      },
      {
        "title": "Review Identified Segregation",
        "action": "Review the identified Segregation of Duties ( SoD ) Violations to verify the rule behavior and assess any detected risks.",
        "image": [
          "/images/articles/1012-how-to-simulate-role-changes-analyze-risks/image42.png"
        ]
      }
    ]
  },
  {
    "id": 1013,
    "slug": "how-to-add-the-high-level-approver",
    "title": "How To Add The High-Level Approver",
    "excerpt": "Learn how to how to add the high-level approver.",
    "content": "# 16). How To Add The High-Level Approver\r\n\r\nStep 1: Click Workflow from the top navigation menu and Select High Level Approvers.\r\n\r\n![Step 1](/images/articles/1013-how-to-add-the-high-level-approver/step1.png)\r\n\r\n---\r\n\r\nStep 2: Click Add Approver in the top right corner of the page.\r\n\r\n![Step 2](/images/articles/1013-how-to-add-the-high-level-approver/step2.png)\r\n\r\n---\r\n\r\nStep 3: Select the approver, Scope of authority, time limit and click Add Approver button at the bottom right corner to add the approver.\r\n\r\n![Step 3](/images/articles/1013-how-to-add-the-high-level-approver/step3.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Click Workflow Top",
        "action": "Click Workflow from the top navigation menu and Select High Level Approvers.",
        "image": [
          "/images/articles/1013-how-to-add-the-high-level-approver/step1.png"
        ]
      },
      {
        "title": "Click Add Approver",
        "action": "Click Add Approver in the top right corner of the page.",
        "image": [
          "/images/articles/1013-how-to-add-the-high-level-approver/step2.png"
        ]
      },
      {
        "title": "Select Approver Scope",
        "action": "Select the approver, Scope of authority, time limit and click Add Approver button at the bottom right corner to add the approver.",
        "image": [
          "/images/articles/1013-how-to-add-the-high-level-approver/step3.png"
        ]
      }
    ]
  },
  {
    "id": 1014,
    "slug": "how-to-add-the-sign-off-escalation",
    "title": "How To Add The Sign Off Escalation",
    "excerpt": "Learn how to how to add the sign off escalation.",
    "content": "# 17). How To Add The Sign Off Escalation\r\n\r\nStep 1: Click Workflow from the top navigation menu and Select Sign-off Escalations.\r\n\r\n![Step 1](/images/articles/1014-how-to-add-the-sign-off-escalation/step1.png)\r\n\r\n---\r\n\r\nStep 2: In the Systems panel on the left, select the required SAP system and then Click Add First Level in the center of the page.\r\n\r\n![Step 2](/images/articles/1014-how-to-add-the-sign-off-escalation/step2.png)\r\n\r\n---\r\n\r\nStep 3: Fill All the details required for the Escalation. You can also add another Escalation level if needed.\r\n\r\n![Step 3](/images/articles/1014-how-to-add-the-sign-off-escalation/step3.png)\r\n\r\n---\r\n\r\nStep 4: After completing all escalation levels, click on the Save icon located in the top right corner of the page.\r\n\r\n![Step 4](/images/articles/1014-how-to-add-the-sign-off-escalation/step4.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Click Workflow Top",
        "action": "Click Workflow from the top navigation menu and Select Sign-off Escalations.",
        "image": [
          "/images/articles/1014-how-to-add-the-sign-off-escalation/step1.png"
        ]
      },
      {
        "title": "Systems Panel Left",
        "action": "In the Systems panel on the left, select the required SAP system and then Click Add First Level in the center of the page.",
        "image": [
          "/images/articles/1014-how-to-add-the-sign-off-escalation/step2.png"
        ]
      },
      {
        "title": "Fill All Details",
        "action": "Fill All the details required for the Escalation. You can also add another Escalation level if needed.",
        "image": [
          "/images/articles/1014-how-to-add-the-sign-off-escalation/step3.png"
        ]
      },
      {
        "title": "After Completing All",
        "action": "After completing all escalation levels, click on the Save icon located in the top right corner of the page.",
        "image": [
          "/images/articles/1014-how-to-add-the-sign-off-escalation/step4.png"
        ]
      }
    ]
  },
  {
    "id": 1015,
    "slug": "how-to-create-and-validate-a-sod-rule-in-risk-rule-builder",
    "title": "How to Create and Validate a SoD Rule in Risk Rule Builder",
    "excerpt": "Learn how to how to create and validate a sod rule in risk rule builder.",
    "content": "# How to Create and Validate a SoD Rule in Risk Rule Builder\r\n\r\n\r\n---\r\n\r\nStep 1: Navigate to the Governance module and open Risk Rule Builder.\r\n\r\n![Step 1](/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_62.jpeg)\r\n\r\n\r\n---\r\n\r\nStep 2: Click New Rule to launch the Rule creation panel.\r\n\r\n---\r\n\r\nStep 3: Enter the required rule details and configure the rule using one of the following\r\nmethods:\r\n• T-Code / Authorization Object Based\r\n• Profile Based\r\n\r\n![Step 3](/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_63.png)\r\n\r\n\r\n![Step 3](/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_64.png)\r\n\r\n• Role Based\r\nNote: Only one rule type can be selected and configured at a time.\r\n\r\n---\r\n\r\nStep 4: After completing the configuration, click Save Rule and then select Run Scan to\r\nexecute the rule against the available data.\r\n\r\n![Step 4](/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_65.png)\r\n\r\n\r\n![Step 4](/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_66.png)\r\n\r\n\r\n---\r\n\r\nStep 5: Once the scan is complete, navigate to the appropriate Users tab and open SoD\r\nAnalysis\r\n\r\n![Step 5](/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_67.png)\r\n\r\n\r\n![Step 5](/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_68.png)\r\n\r\n\r\n---\r\n\r\nStep 6: Review the identified Segregation of Duties (SoD) Violations to verify the rule\r\nbehavior and assess any detected risks.\r\n\r\n![Step 6](/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_69.png)\r\n\r\n\r\n![Step 6](/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_70.png)\r\n\r\n\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Navigate Governance Module",
        "action": "Navigate to the Governance module and open Risk Rule Builder.",
        "image": [
          "/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_62.jpeg"
        ]
      },
      {
        "title": "Click New Rule",
        "action": "Click New Rule to launch the Rule creation panel.",
        "image": []
      },
      {
        "title": "Enter Required Rule",
        "action": "Enter the required rule details and configure the rule using one of the following methods: • T-Code / Authorization Object Based • Profile Based • Role Based Note: Only one rule type can be selected and configured at a time.",
        "image": [
          "/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_63.png",
          "/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_64.png"
        ]
      },
      {
        "title": "After Completing Configuration",
        "action": "After completing the configuration, click Save Rule and then select Run Scan to execute the rule against the available data.",
        "image": [
          "/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_65.png",
          "/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_66.png"
        ]
      },
      {
        "title": "Once Scan Complete",
        "action": "Once the scan is complete, navigate to the appropriate Users tab and open SoD Analysis",
        "image": [
          "/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_67.png",
          "/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_68.png"
        ]
      },
      {
        "title": "Review Identified Segregation",
        "action": "Review the identified Segregation of Duties (SoD) Violations to verify the rule behavior and assess any detected risks.",
        "image": [
          "/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_69.png",
          "/images/articles/1015-how-to-create-and-validate-a-sod-rule-in-risk-rule-builder/ordered_img_70.png"
        ]
      }
    ]
  },
  {
    "id": 1016,
    "slug": "how-to-use-radar-view",
    "title": "How to Use Radar View",
    "excerpt": "Learn how to how to use radar view.",
    "content": "# How to Use Radar View\r\n\r\n---\r\nStep 1: Search Access Information\r\n\r\nNavigate to Access Control → Radar View and search for a Role, User, Profile, User Group, T-Code, SoD Rule, or Finding to view all related information in one\r\n\r\nplace.\r\n\r\n![image32.png](/images/articles/1016-how-to-use-radar-view/image32.png)\r\n\r\n---\r\nStep 2: Review Relationships\r\n\r\nSelect the required result to review its details and relationships.\r\n\r\n![image33.png](/images/articles/1016-how-to-use-radar-view/image33.png)\r\n\r\n---\r\nStep 3: Analyze and Act\r\n\r\nAnalyze the results and use them for remediation, audit, or compliance activities.\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Search Access Information",
        "action": "Search Access Information Navigate to Access Control → Radar View and search for a Role, User, Profile, User Group, T-Code, SoD Rule, or Finding to view all related information in one place.",
        "image": [
          "/images/articles/1016-how-to-use-radar-view/image32.png"
        ]
      },
      {
        "title": "Review Relationships Select",
        "action": "Review Relationships Select the required result to review its details and relationships.",
        "image": [
          "/images/articles/1016-how-to-use-radar-view/image33.png"
        ]
      },
      {
        "title": "Analyze Act Analyze",
        "action": "Analyze and Act Analyze the results and use them for remediation, audit, or compliance activities.",
        "image": []
      }
    ]
  },
  {
    "id": 1017,
    "slug": "how-to-view-my-requests",
    "title": "How to View My Requests",
    "excerpt": "Learn how to how to view my requests.",
    "content": "# How to View My Requests\r\n\r\n---\r\nStep 1: Open Request Ticket\r\n\r\nNavigate t\r\n\r\no\r\n\r\nGovernance → Request Ticket\r\n\r\n.\r\n\r\n![image4f.png](/images/articles/1017-how-to-view-my-requests/image4f.png)\r\n\r\n---\r\nStep 2: Open My Requests\r\n\r\nSele\r\n\r\nct the\r\n\r\nMy Requests\r\n\r\ntab\r\n\r\n.\r\n\r\n![image57.png](/images/articles/1017-how-to-view-my-requests/image57.png)\r\n\r\n---\r\nStep 3: Review Submitted Requests\r\n\r\nView all requests you have\r\n\r\nsubmitted\r\n\r\nalong with their\r\n\r\nstatus\r\n\r\nand request details.\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Open Request Ticket",
        "action": "Open Request Ticket Navigate t o Governance → Request Ticket .",
        "image": [
          "/images/articles/1017-how-to-view-my-requests/image4f.png"
        ]
      },
      {
        "title": "Open My Requests",
        "action": "Open My Requests Sele ct the My Requests tab .",
        "image": [
          "/images/articles/1017-how-to-view-my-requests/image57.png"
        ]
      },
      {
        "title": "Review Submitted Requests",
        "action": "Review Submitted Requests View all requests you have submitted along with their status and request details.",
        "image": []
      }
    ]
  },
  {
    "id": 1018,
    "slug": "how-to-view-pending-approvals",
    "title": "How to View Pending Approvals",
    "excerpt": "Learn how to how to view pending approvals.",
    "content": "# How to View Pending Approvals\r\n\r\n---\r\nStep 1: Open Request Ticket\r\n\r\nNavigate\r\n\r\nto Governance → Request Ticket.\r\n\r\n![image4f.png](/images/articles/1018-how-to-view-pending-approvals/image4f.png)\r\n\r\n---\r\nStep 2: Open Pending Approval\r\n\r\nSelect th\r\n\r\ne\r\n\r\nPending Approval\r\n\r\ntab to view\r\n\r\nall requests awaiting your approval.\r\n\r\n![image52.png](/images/articles/1018-how-to-view-pending-approvals/image52.png)\r\n\r\n---\r\nStep 3: Review and Process the Request\r\n\r\nOpen the required request and review its details. Based on the request type, perform the ap\r\n\r\npropriate action:\r\n\r\nNo Conflicts:\r\n\r\nThe request can be\r\n\r\nApproved\r\n\r\nor\r\n\r\nRejected\r\n\r\ndirectly.\r\n\r\n![image53.png](/images/articles/1018-how-to-view-pending-approvals/image53.png)\r\n\r\nRequest with Conflicts:\r\n\r\nReview the conflict details, provide the required\r\n\r\nAcknowledgement\r\n\r\n, and then\r\n\r\nApprove\r\n\r\nor\r\n\r\nReject\r\n\r\nthe request.\r\n\r\n![image54.png](/images/articles/1018-how-to-view-pending-approvals/image54.png)\r\n\r\n![image55.png](/images/articles/1018-how-to-view-pending-approvals/image55.png)\r\n\r\nRequestor is also the Approver/Observer:\r\n\r\nIf you are the\r\n\r\nRequestor\r\n\r\nand the assigned\r\n\r\nObserver/Approver\r\n\r\n, you cannot approve or\r\n\r\nreject your own request. The request must be processed by another authorized approver.\r\n\r\n![image56.png](/images/articles/1018-how-to-view-pending-approvals/image56.png)\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Open Request Ticket",
        "action": "Open Request Ticket Navigate to Governance → Request Ticket.",
        "image": [
          "/images/articles/1018-how-to-view-pending-approvals/image4f.png"
        ]
      },
      {
        "title": "Open Pending Approval",
        "action": "Open Pending Approval Select th e Pending Approval tab to view all requests awaiting your approval.",
        "image": [
          "/images/articles/1018-how-to-view-pending-approvals/image52.png"
        ]
      },
      {
        "title": "Review Process Request",
        "action": "Review and Process the Request Open the required request and review its details. Based on the request type, perform the ap propriate action: No Conflicts: The request can be Approved or Rejected directly. Request with Conflicts: Review the conflict details, provide the required Acknowledgement , and then Approve or Reject the request. Requestor is also the Approver/Observer: If you are the Requestor and the assigned Observer/Approver , you cannot approve or reject your own request. The request must be processed by another authorized approver.",
        "image": [
          "/images/articles/1018-how-to-view-pending-approvals/image53.png",
          "/images/articles/1018-how-to-view-pending-approvals/image54.png",
          "/images/articles/1018-how-to-view-pending-approvals/image55.png",
          "/images/articles/1018-how-to-view-pending-approvals/image56.png"
        ]
      }
    ]
  },
  {
    "id": 1019,
    "slug": "how-to-view-request-summary",
    "title": "How to View Request Summary",
    "excerpt": "Learn how to how to view request summary.",
    "content": "# How to View Request Summary\r\n\r\n---\r\nStep 1: Open Request Ticket\r\n\r\nNavig\r\n\r\nate to Governance → Request Ticket.\r\n\r\n![image4f.png](/images/articles/1019-how-to-view-request-summary/image4f.png)\r\n\r\n---\r\nStep 2: View Request Details\r\n\r\nSelect the required request to review the complete request summary.\r\n\r\n![image50.png](/images/articles/1019-how-to-view-request-summary/image50.png)\r\n\r\n---\r\nStep 3: Download the Audit Report\r\n\r\nO\r\n\r\nnce the request is Approved, click Audit Report to download the Role Access Audit Report.\r\n\r\n![image51.png](/images/articles/1019-how-to-view-request-summary/image51.png)\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Open Request Ticket",
        "action": "Open Request Ticket Navig ate to Governance → Request Ticket.",
        "image": [
          "/images/articles/1019-how-to-view-request-summary/image4f.png"
        ]
      },
      {
        "title": "View Request Details",
        "action": "View Request Details Select the required request to review the complete request summary.",
        "image": [
          "/images/articles/1019-how-to-view-request-summary/image50.png"
        ]
      },
      {
        "title": "Download Audit Report",
        "action": "Download the Audit Report O nce the request is Approved, click Audit Report to download the Role Access Audit Report.",
        "image": [
          "/images/articles/1019-how-to-view-request-summary/image51.png"
        ]
      }
    ]
  },
  {
    "id": 1020,
    "slug": "how-to-view-the-request-approval",
    "title": "How To View The Request Approval",
    "excerpt": "Learn how to how to view the request approval.",
    "content": "# 14). How To View The Request Approval\r\n\r\nStep 1: Click Workflow from the top navigation menu and Select Approvals.\r\n\r\n![Step 1](/images/articles/1020-how-to-view-the-request-approval/step1.png)\r\n\r\n---\r\n\r\nStep 2: Here you can Review firefighter access requests, track approval status, view AI Risk Assessment results, and access request details.\r\n\r\n![Step 2](/images/articles/1020-how-to-view-the-request-approval/step2.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Click Workflow Top",
        "action": "Click Workflow from the top navigation menu and Select Approvals.",
        "image": [
          "/images/articles/1020-how-to-view-the-request-approval/step1.png"
        ]
      },
      {
        "title": "Review Firefighter Access",
        "action": "Here you can Review firefighter access requests, track approval status, view AI Risk Assessment results, and access request details.",
        "image": [
          "/images/articles/1020-how-to-view-the-request-approval/step2.png"
        ]
      }
    ]
  },
  {
    "id": 1021,
    "slug": "risk-intelligence",
    "title": "Risk Intelligence",
    "excerpt": "Learn how to risk intelligence.",
    "content": "# Risk Intelligence\r\n\nStep 1: Login\r\n\nto the Governance → Risk Intelligence Dashboard and run a scan across connected SAP systems. Review the dashboard summary, findings, trends, and top risk users.\r\n\n![image43.png](/images/articles/1021-risk-intelligence/image43.png)\r\n\nStep 2: Open\r\n\nthe relevant finding category (\r\n\nSoD\r\n\n, Critical Access, Fraud Risk, or Vulnerability). Review the affected user, violated\r\n\nrule\r\n\n, system, and risk severity.\r\n\n![image44.png](/images/articles/1021-risk-intelligence/image44.png)\r\n\n![image45.png](/images/articles/1021-risk-intelligence/image45.png)\r\n\n![image46.png](/images/articles/1021-risk-intelligence/image46.png)\r\n\n![image47.png](/images/articles/1021-risk-intelligence/image47.png)\r\n\n![image48.png](/images/articles/1021-risk-intelligence/image48.png)\r\n\n![image49.png](/images/articles/1021-risk-intelligence/image49.png)\r\n\n![image4a.png](/images/articles/1021-risk-intelligence/image4a.png)\r\n\nStep 3: Confirm\r\n\nwhether the identified access is business justified with the process owner.\r\n\nDetermine\r\n\nwhether the risk should be remediated or mitigated.\r\n\n![image4b.png](/images/articles/1021-risk-intelligence/image4b.png)\r\n\n![image4c.png](/images/articles/1021-risk-intelligence/image4c.png)\r\n\nStep 4: Remove\r\n\nor\r\n\nmodify\r\n\naccess to remediate the\r\n\nrisk, or\r\n\napply a compensating control with approval.\r\n\nAssign owners, define validity periods, and activate mitigation controls where\r\n\nrequired\r\n\n.\r\n\n![image4d.png](/images/articles/1021-risk-intelligence/image4d.png)\r\n\n---\r\nStep 5: Re-run the scan to verify\r\n\nrisks\r\n\nare resolved or mitigated and\r\n\nmonitor\r\n\nactive controls. Generate compliance reports, review metrics, and continuously\r\n\nmonitor\r\n\nnew risks.\r\n\n![image4e.png](/images/articles/1021-risk-intelligence/image4e.png)\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Login Governance →",
        "action": "Login to the Governance → Risk Intelligence Dashboard and run a scan across connected SAP systems. Review the dashboard summary, findings, trends, and top risk users.",
        "image": [
          "/images/articles/1021-risk-intelligence/image43.png"
        ]
      },
      {
        "title": "Open Relevant Finding",
        "action": "Open the relevant finding category ( SoD , Critical Access, Fraud Risk, or Vulnerability). Review the affected user, violated rule , system, and risk severity.",
        "image": [
          "/images/articles/1021-risk-intelligence/image44.png",
          "/images/articles/1021-risk-intelligence/image45.png",
          "/images/articles/1021-risk-intelligence/image46.png",
          "/images/articles/1021-risk-intelligence/image47.png",
          "/images/articles/1021-risk-intelligence/image48.png",
          "/images/articles/1021-risk-intelligence/image49.png",
          "/images/articles/1021-risk-intelligence/image4a.png"
        ]
      },
      {
        "title": "Confirm Identified Access",
        "action": "Confirm whether the identified access is business justified with the process owner. Determine whether the risk should be remediated or mitigated.",
        "image": [
          "/images/articles/1021-risk-intelligence/image4b.png",
          "/images/articles/1021-risk-intelligence/image4c.png"
        ]
      },
      {
        "title": "Remove Modify Access",
        "action": "Remove or modify access to remediate the risk, or apply a compensating control with approval. Assign owners, define validity periods, and activate mitigation controls where required .",
        "image": [
          "/images/articles/1021-risk-intelligence/image4d.png"
        ]
      },
      {
        "title": "Re-run Scan Verify",
        "action": "Re-run the scan to verify risks are resolved or mitigated and monitor active controls. Generate compliance reports, review metrics, and continuously monitor new risks.",
        "image": [
          "/images/articles/1021-risk-intelligence/image4e.png"
        ]
      }
    ]
  },
  {
    "id": 1022,
    "slug": "steps-to-access-and-manage-my-requests",
    "title": "Steps to Access and Manage My Requests",
    "excerpt": "Learn how to steps to access and manage my requests.",
    "content": "# Steps to Access and Manage My Requests\r\n\r\nClick Workflow from the top navigation menu.\r\n\r\nSelect My Requests from the dropdown list.\r\n\r\n![Screenshot](/images/articles/1022-steps-to-access-and-manage-my-requests/imagec.png)\r\n\r\nView requests under the All, Pending, Approved, or Rejected tabs.\r\n\r\n![Screenshot](/images/articles/1022-steps-to-access-and-manage-my-requests/image6.png)\r\n\r\nSelect All, Pending, Approved, or Rejected to view requests by status.\r\n\r\nUse the Search field to find a specific request.\r\n\r\nClick Filter and select the date ranges to refine the request list.\r\n\r\nClick Sessions to view firefighter access sessions.\r\n\r\nClick + New to create a new firefighter access request.\r\n\r\n4. You can view the details, approval of workflow status, and access window of all your requests.\r\n\r\n5. View the AI Risk Assessment score and risk level associated with the request.\r\n\r\n6. Click Filter to refine the request list based on your preferred date ranges.\r\n\r\n![Screenshot](/images/articles/1022-steps-to-access-and-manage-my-requests/image8.png)\r\n\r\n7. Click Sessions to view the details of the active firefighter session.\r\n\r\n![Screenshot](/images/articles/1022-steps-to-access-and-manage-my-requests/image9.png)\r\n\r\n![Screenshot](/images/articles/1022-steps-to-access-and-manage-my-requests/imagea.png)\r\n\r\n8. Click + New to create a new firefighter access request.\r\n\r\n9. Click the Logs to view the recorded activity of the selected request.\r\n\r\n![Screenshot](/images/articles/1022-steps-to-access-and-manage-my-requests/image5.png)\r\n\r\n10.The SAP LOGS provides a consolidated view of system logs and user activities with filtering and severity tracking options.\r\n\r\n![Screenshot](/images/articles/1022-steps-to-access-and-manage-my-requests/image7.png)\r\n\r\n11. Click Details to view the complete information and workflow status of the selected request.\r\n\r\n![Screenshot](/images/articles/1022-steps-to-access-and-manage-my-requests/imaged.png)\r\n\r\n12. The Request Details panel displays request information, status, and approval of workflow history.\r\n\r\n![Screenshot](/images/articles/1022-steps-to-access-and-manage-my-requests/imagef.png)\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Click Workflow Top",
        "action": "Click Workflow from the top navigation menu. Select My Requests from the dropdown list. View requests under the All, Pending, Approved, or Rejected tabs. Select All, Pending, Approved, or Rejected to view requests by status. Use the Search field to find a specific request. Click Filter and select the date ranges to refine the request list. Click Sessions to view firefighter access sessions. Click + New to create a new firefighter access request.",
        "image": [
          "/images/articles/1022-steps-to-access-and-manage-my-requests/imagec.png",
          "/images/articles/1022-steps-to-access-and-manage-my-requests/image6.png"
        ]
      },
      {
        "title": "View Details Approval",
        "action": "You can view the details, approval of workflow status, and access window of all your requests.",
        "image": []
      },
      {
        "title": "View AI Risk",
        "action": "View the AI Risk Assessment score and risk level associated with the request.",
        "image": []
      },
      {
        "title": "Click Filter Refine",
        "action": "Click Filter to refine the request list based on your preferred date ranges.",
        "image": [
          "/images/articles/1022-steps-to-access-and-manage-my-requests/image8.png"
        ]
      },
      {
        "title": "Click Sessions View",
        "action": "Click Sessions to view the details of the active firefighter session.",
        "image": [
          "/images/articles/1022-steps-to-access-and-manage-my-requests/image9.png",
          "/images/articles/1022-steps-to-access-and-manage-my-requests/imagea.png"
        ]
      },
      {
        "title": "Click + New",
        "action": "Click + New to create a new firefighter access request.",
        "image": []
      },
      {
        "title": "Click Logs View",
        "action": "Click the Logs to view the recorded activity of the selected request.",
        "image": [
          "/images/articles/1022-steps-to-access-and-manage-my-requests/image5.png"
        ]
      },
      {
        "title": "SAP LOGS Provides",
        "action": "The SAP LOGS provides a consolidated view of system logs and user activities with filtering and severity tracking options.",
        "image": [
          "/images/articles/1022-steps-to-access-and-manage-my-requests/image7.png"
        ]
      },
      {
        "title": "Click Details View",
        "action": "Click Details to view the complete information and workflow status of the selected request.",
        "image": [
          "/images/articles/1022-steps-to-access-and-manage-my-requests/imaged.png"
        ]
      },
      {
        "title": "Request Details Panel",
        "action": "The Request Details panel displays request information, status, and approval of workflow history.",
        "image": [
          "/images/articles/1022-steps-to-access-and-manage-my-requests/imagef.png"
        ]
      }
    ]
  },
  {
    "id": 1023,
    "slug": "steps-to-check-and-review-the-approval-of-the-requests",
    "title": "Steps to check and review the Approval of the requests",
    "excerpt": "Learn how to steps to check and review the approval of the requests.",
    "content": "# Steps to check and review the Approval of the requests\r\n\r\n1. From the top navigation menu, click Workflow.\r\n\r\n2. Select Approvals from the Workflow menu.\r\n\r\n![Screenshot](/images/articles/1023-steps-to-check-and-review-the-approval-of-the-requests/image10.png)\r\n\r\n3. Review the list of requests displayed on the Approvals page.\r\n\r\n4. Use the status tabs (All, Pending, Approved, Rejected, or Sign Off) to narrow down  the requests if required.\r\n\r\n5. Identify the request you want to review.\r\n\r\n6. Click the Details button for the required request.\r\n\r\n![Screenshot](/images/articles/1023-steps-to-check-and-review-the-approval-of-the-requests/image11.png)\r\n\r\n7. The Request Details panel opens, displaying complete request information.\r\n\r\n![Screenshot](/images/articles/1023-steps-to-check-and-review-the-approval-of-the-requests/image12.png)\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Top Navigation Menu",
        "action": "From the top navigation menu, click Workflow.",
        "image": []
      },
      {
        "title": "Select Approvals Workflow",
        "action": "Select Approvals from the Workflow menu.",
        "image": [
          "/images/articles/1023-steps-to-check-and-review-the-approval-of-the-requests/image10.png"
        ]
      },
      {
        "title": "Review List Requests",
        "action": "Review the list of requests displayed on the Approvals page.",
        "image": []
      },
      {
        "title": "Use Status Tabs",
        "action": "Use the status tabs (All, Pending, Approved, Rejected, or Sign Off) to narrow down  the requests if required.",
        "image": []
      },
      {
        "title": "Identify Request Want",
        "action": "Identify the request you want to review.",
        "image": []
      },
      {
        "title": "Click Details Button",
        "action": "Click the Details button for the required request.",
        "image": [
          "/images/articles/1023-steps-to-check-and-review-the-approval-of-the-requests/image11.png"
        ]
      },
      {
        "title": "Request Details Panel",
        "action": "The Request Details panel opens, displaying complete request information.",
        "image": [
          "/images/articles/1023-steps-to-check-and-review-the-approval-of-the-requests/image12.png"
        ]
      }
    ]
  },
  {
    "id": 1024,
    "slug": "steps-to-configure-high-level-approvers",
    "title": "Steps to Configure High-Level Approvers",
    "excerpt": "Learn how to steps to configure high-level approvers.",
    "content": "# Steps to Configure High-Level Approvers\r\n\r\nStep 1: Navigate to the High-Level Approvers Page\r\n\r\nFrom the top navigation menu, click Workflow.\r\n\r\nSelect High Level Approvers from the Configuration section.\r\n\r\n![Screenshot](/images/articles/1024-steps-to-configure-high-level-approvers/image17.png)\r\n\r\nStep 2: Add a New High-Level Approver\r\n\r\nClick Add Approver in the upper-right corner of the page.\r\n\r\n![Screenshot](/images/articles/1024-steps-to-configure-high-level-approvers/image18.png)\r\n\r\n2. Fill all the requested High Level Approver details.\r\n\r\n3. Click Add Approver to save the configuration.\r\n\r\n![Screenshot](/images/articles/1024-steps-to-configure-high-level-approvers/image19.png)\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Navigate High-Level Approvers",
        "action": "Navigate to the High-Level Approvers Page From the top navigation menu, click Workflow. Select High Level Approvers from the Configuration section.",
        "image": [
          "/images/articles/1024-steps-to-configure-high-level-approvers/image17.png"
        ]
      },
      {
        "title": "Add New High-Level",
        "action": "Add a New High-Level Approver Click Add Approver in the upper-right corner of the page.",
        "image": [
          "/images/articles/1024-steps-to-configure-high-level-approvers/image18.png"
        ]
      },
      {
        "title": "Fill All Requested",
        "action": "Fill all the requested High Level Approver details.",
        "image": []
      },
      {
        "title": "Click Add Approver",
        "action": "Click Add Approver to save the configuration.",
        "image": [
          "/images/articles/1024-steps-to-configure-high-level-approvers/image19.png"
        ]
      }
    ]
  },
  {
    "id": 1025,
    "slug": "steps-to-configure-sign-off-escalations",
    "title": "Steps to Configure Sign-Off Escalations",
    "excerpt": "Learn how to steps to configure sign-off escalations.",
    "content": "# Steps to Configure Sign-Off Escalations\r\n\r\nStep 1: Navigate to the Sign-Off Escalations Page\r\n\r\nFrom the top navigation menu, click Workflow.\r\n\r\nSelect Sign-Off Escalations from the dropdown menu.\r\n\r\n![Screenshot](/images/articles/1025-steps-to-configure-sign-off-escalations/image1a.png)\r\n\r\nStep 2: Add the First Escalation Level\r\n\r\nIn the Systems panel on the left, select the required SAP system.\r\n\r\n2.   Click Add First Level in the center of the page.\r\n\r\n![Screenshot](/images/articles/1025-steps-to-configure-sign-off-escalations/image1b.png)\r\n\r\nStep 4: Add the Escalation Level\r\n\r\n1. Fill All the details required for the Escalation.\r\n\r\n2. You can also add another Escalation level if needed.\r\n\r\n![Screenshot](/images/articles/1025-steps-to-configure-sign-off-escalations/image1c.png)\r\n\r\n3. After completing all escalation levels, click on the Save icon located in the upper-right corner of the page.\r\n\r\n![Screenshot](/images/articles/1025-steps-to-configure-sign-off-escalations/image1d.png)\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Navigate Sign-Off Escalations",
        "action": "Navigate to the Sign-Off Escalations Page From the top navigation menu, click Workflow. Select Sign-Off Escalations from the dropdown menu.",
        "image": [
          "/images/articles/1025-steps-to-configure-sign-off-escalations/image1a.png"
        ]
      },
      {
        "title": "Add First Escalation",
        "action": "Add the First Escalation Level In the Systems panel on the left, select the required SAP system.",
        "image": []
      },
      {
        "title": "Click Add First",
        "action": "Click Add First Level in the center of the page.",
        "image": [
          "/images/articles/1025-steps-to-configure-sign-off-escalations/image1b.png"
        ]
      },
      {
        "title": "Add Escalation Level",
        "action": "Add the Escalation Level",
        "image": []
      },
      {
        "title": "Fill All Details",
        "action": "Fill All the details required for the Escalation.",
        "image": []
      },
      {
        "title": "Add Another Escalation",
        "action": "You can also add another Escalation level if needed.",
        "image": [
          "/images/articles/1025-steps-to-configure-sign-off-escalations/image1c.png"
        ]
      },
      {
        "title": "After Completing All",
        "action": "After completing all escalation levels, click on the Save icon located in the upper-right corner of the page.",
        "image": [
          "/images/articles/1025-steps-to-configure-sign-off-escalations/image1d.png"
        ]
      }
    ]
  },
  {
    "id": 1026,
    "slug": "steps-to-create-a-new-request",
    "title": "Steps to Create a New Request",
    "excerpt": "Learn how to steps to create a new request.",
    "content": "# Steps to Create a New Request\r\n\r\n---\r\nStep 1: Click Workflow from the top navigation menu. Select New Request from the dropdown list.\r\n\r\n![Screenshot](/images/articles/1026-steps-to-create-a-new-request/imageb.png)\r\n\r\n---\r\nStep 2: Enter the required request details. Click Submit Request to create the request.\r\n\r\n![Screenshot](/images/articles/1026-steps-to-create-a-new-request/image3.png)\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Click Workflow Top",
        "action": "Click Workflow from the top navigation menu. Select New Request from the dropdown list.",
        "image": [
          "/images/articles/1026-steps-to-create-a-new-request/imageb.png"
        ]
      },
      {
        "title": "Enter Required Request",
        "action": "Enter the required request details. Click Submit Request to create the request.",
        "image": [
          "/images/articles/1026-steps-to-create-a-new-request/image3.png"
        ]
      }
    ]
  },
  {
    "id": 1027,
    "slug": "steps-to-view-and-manage-active-sessions",
    "title": "Steps to View and Manage Active Sessions",
    "excerpt": "Learn how to steps to view and manage active sessions.",
    "content": "# Steps to View and Manage Active Sessions\r\n\r\nStep 1: Navigate to the Sessions Page\r\n\r\nFrom the top navigation menu, click Workflow.\r\n\r\nSelect Sessions from the dropdown menu.\r\n\r\n![Screenshot](/images/articles/1027-steps-to-view-and-manage-active-sessions/image15.png)\r\n\r\nStep 2: Review Active Sessions\r\n\r\nSelect the Active tab to view currently active firefighter sessions.\r\n\r\nExpand the required system to view active users and session details.\r\n\r\nStep 3: Revoke an Active Session\r\n\r\nLocate the active session that needs to be terminated.\r\n\r\nClick Revoke Session.\r\n\r\n![Screenshot](/images/articles/1027-steps-to-view-and-manage-active-sessions/image16.png)\r\n\r\nStep 4: Refresh Session Information\r\n\r\nClick the Refresh icon on the Sessions page to retrieve the latest session data.\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Navigate Sessions Page",
        "action": "Navigate to the Sessions Page From the top navigation menu, click Workflow. Select Sessions from the dropdown menu.",
        "image": [
          "/images/articles/1027-steps-to-view-and-manage-active-sessions/image15.png"
        ]
      },
      {
        "title": "Review Active Sessions",
        "action": "Review Active Sessions Select the Active tab to view currently active firefighter sessions. Expand the required system to view active users and session details.",
        "image": []
      },
      {
        "title": "Revoke Active Session",
        "action": "Revoke an Active Session Locate the active session that needs to be terminated. Click Revoke Session.",
        "image": [
          "/images/articles/1027-steps-to-view-and-manage-active-sessions/image16.png"
        ]
      },
      {
        "title": "Refresh Session Information",
        "action": "Refresh Session Information Click the Refresh icon on the Sessions page to retrieve the latest session data.",
        "image": []
      }
    ]
  },
  {
    "id": 1028,
    "slug": "steps-to-view-the-escalation-approvals",
    "title": "Steps to view the Escalation Approvals",
    "excerpt": "Learn how to steps to view the escalation approvals.",
    "content": "# Steps to view the Escalation Approvals\r\n\r\nStep 1: Navigate to Escalation Approvals\r\n\r\nFrom the top navigation menu, click Workflow.\r\n\r\nSelect Escalation Approvals from the dropdown menu.\r\n\r\n![Screenshot](/images/articles/1028-steps-to-view-the-escalation-approvals/image13.png)\r\n\r\nStep 2: Review Escalation Requests\r\n\r\nOn the Escalation Approvals page, review the list of escalated requests assigned to your scope.\r\n\r\nCheck the request details and approval status before taking action.\r\n\r\n![Screenshot](/images/articles/1028-steps-to-view-the-escalation-approvals/image14.png)\r\n\r\nStep 3: Verify Escalation Scope\r\n\r\nReview the My Escalation Rights section to confirm your assigned escalation scope.\r\n\r\nIf no scope is assigned, contact your system administrator for access.\r\n\r\nStep 4: Refresh Escalation Data\r\n\r\nClick Refresh to retrieve the latest escalation requests and status updates.\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Navigate Escalation Approvals",
        "action": "Navigate to Escalation Approvals From the top navigation menu, click Workflow. Select Escalation Approvals from the dropdown menu.",
        "image": [
          "/images/articles/1028-steps-to-view-the-escalation-approvals/image13.png"
        ]
      },
      {
        "title": "Review Escalation Requests",
        "action": "Review Escalation Requests On the Escalation Approvals page, review the list of escalated requests assigned to your scope. Check the request details and approval status before taking action.",
        "image": [
          "/images/articles/1028-steps-to-view-the-escalation-approvals/image14.png"
        ]
      },
      {
        "title": "Verify Escalation Scope",
        "action": "Verify Escalation Scope Review the My Escalation Rights section to confirm your assigned escalation scope. If no scope is assigned, contact your system administrator for access.",
        "image": []
      },
      {
        "title": "Refresh Escalation Data",
        "action": "Refresh Escalation Data Click Refresh to retrieve the latest escalation requests and status updates.",
        "image": []
      }
    ]
  },
  {
    "id": 1029,
    "slug": "view-reports-analytics-dashboard",
    "title": "View Reports & Analytics Dashboard",
    "excerpt": "Learn how to view reports & analytics dashboard.",
    "content": "# 24). View Reports & Analytics Dashboard\r\n\r\nStep 1: Open the Reports & Analytics Page\r\n\r\nNavigate to Analytics and select the Report.\r\n\r\n![Step 1](/images/articles/1029-view-reports-analytics-dashboard/step1.png)\r\n\r\n---\r\n\r\nStep 2: Generate a Report\r\n\r\nLocate the required report from the available report cards. Click Generate.\r\n\r\n![Step 2](/images/articles/1029-view-reports-analytics-dashboard/step2.png)\r\n\r\n---\r\n\r\nStep 3: Enter the details.\r\n\r\nSelect the required SAP System, Preferred dates, and all the other required details to generate the Report. Now Click the Generate Report at the bottom right Corner.\r\n\r\n![Step 3](/images/articles/1029-view-reports-analytics-dashboard/step3.png)\r\n\r\n---\r\n\r\nStep 4: Export a Report\r\n\r\nClick the Export CSV on the required report to download the Required Report.\r\n\r\n![Step 4](/images/articles/1029-view-reports-analytics-dashboard/step4.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "workflows",
    "steps": [
      {
        "title": "Open Reports &",
        "action": "Open the Reports & Analytics Page Navigate to Analytics and select the Report.",
        "image": [
          "/images/articles/1029-view-reports-analytics-dashboard/step1.png"
        ]
      },
      {
        "title": "Generate Report Locate",
        "action": "Generate a Report Locate the required report from the available report cards. Click Generate.",
        "image": [
          "/images/articles/1029-view-reports-analytics-dashboard/step2.png"
        ]
      },
      {
        "title": "Enter Details Select",
        "action": "Enter the details. Select the required SAP System, Preferred dates, and all the other required details to generate the Report. Now Click the Generate Report at the bottom right Corner.",
        "image": [
          "/images/articles/1029-view-reports-analytics-dashboard/step3.png"
        ]
      },
      {
        "title": "Export Report Click",
        "action": "Export a Report Click the Export CSV on the required report to download the Required Report.",
        "image": [
          "/images/articles/1029-view-reports-analytics-dashboard/step4.png"
        ]
      }
    ]
  },
  {
    "id": 1030,
    "slug": "how-to-create-a-new-firefighter-access-request",
    "title": "How To Create A New Firefighter Access Request",
    "excerpt": "Learn how to how to create a new firefighter access request.",
    "content": "# 11). How To Create A New Firefighter Access Request\n\nStep 1: Click Workflow from the top navigation menu and Select New Request from the dropdown list.\n\n![Step 1](/images/articles/1030-how-to-create-a-new-firefighter-access-request/imageb.png)\n\n---\n\nStep 2: Enter the required request details.\n\n![Step 2](/images/articles/1030-how-to-create-a-new-firefighter-access-request/image3.png)\n\n---\n\nStep 3: Click Submit Request to create the request.\n\n---\n",
    "categoryId": "firefighter-access",
    "steps": [
      {
        "title": "Click Workflow Top",
        "action": "Click Workflow from the top navigation menu and Select New Request from the dropdown list.",
        "image": [
          "/images/articles/1030-how-to-create-a-new-firefighter-access-request/imageb.png"
        ]
      },
      {
        "title": "Enter Required Request",
        "action": "Enter the required request details.",
        "image": [
          "/images/articles/1030-how-to-create-a-new-firefighter-access-request/image3.png"
        ]
      },
      {
        "title": "Click Submit Request",
        "action": "Click Submit Request to create the request.",
        "image": []
      }
    ]
  },
  {
    "id": 1031,
    "slug": "how-to-track-manage-your-firefighter-access-requests",
    "title": "How To Track & Manage Your Firefighter Access Requests",
    "excerpt": "Learn how to how to track & manage your firefighter access requests.",
    "content": "# 12). How To Track & Manage Your Firefighter Access Requests\r\n\r\nStep 1: Click Workflow from the top navigation menu and Select My Requests.\r\n\r\n![Step 1](/images/articles/1031-how-to-track-manage-your-firefighter-access-requests/step1.png)\r\n\r\n---\r\n\r\nStep 2: Here You can manage and track the status of the firefighter access request also view the AI risk assessment score.\r\n\r\n![Step 2](/images/articles/1031-how-to-track-manage-your-firefighter-access-requests/step2.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "firefighter-access",
    "steps": [
      {
        "title": "Click Workflow Top",
        "action": "Click Workflow from the top navigation menu and Select My Requests.",
        "image": [
          "/images/articles/1031-how-to-track-manage-your-firefighter-access-requests/step1.png"
        ]
      },
      {
        "title": "Manage Track Status",
        "action": "Here You can manage and track the status of the firefighter access request also view the AI risk assessment score.",
        "image": [
          "/images/articles/1031-how-to-track-manage-your-firefighter-access-requests/step2.png"
        ]
      }
    ]
  },
  {
    "id": 1032,
    "slug": "how-to-view-and-manage-the-active-firefighter-session",
    "title": "How To View And Manage The Active Firefighter Session",
    "excerpt": "Learn how to how to view and manage the active firefighter session.",
    "content": "# 15). How To View And Manage The Active Firefighter Session\r\n\r\nStep 1: Click Workflow from the top navigation menu and select Sessions.\r\n\r\n![Step 1](/images/articles/1032-how-to-view-and-manage-the-active-firefighter-session/step1.png)\r\n\r\n---\r\n\r\nStep 2: The Sessions page is used to monitor and manage the Firefighter sessions across configured SAP system.\r\n\r\n![Step 2](/images/articles/1032-how-to-view-and-manage-the-active-firefighter-session/step2.png)\r\n\r\n---\r\n\r\nStep 3: Locate the active session that needs to be terminated. Click Revoke Session to terminate.\r\n\r\n![Step 3](/images/articles/1032-how-to-view-and-manage-the-active-firefighter-session/step3.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "firefighter-access",
    "steps": [
      {
        "title": "Click Workflow Top",
        "action": "Click Workflow from the top navigation menu and select Sessions.",
        "image": [
          "/images/articles/1032-how-to-view-and-manage-the-active-firefighter-session/step1.png"
        ]
      },
      {
        "title": "Sessions Page Used",
        "action": "The Sessions page is used to monitor and manage the Firefighter sessions across configured SAP system.",
        "image": [
          "/images/articles/1032-how-to-view-and-manage-the-active-firefighter-session/step2.png"
        ]
      },
      {
        "title": "Locate Active Session",
        "action": "Locate the active session that needs to be terminated. Click Revoke Session to terminate.",
        "image": [
          "/images/articles/1032-how-to-view-and-manage-the-active-firefighter-session/step3.png"
        ]
      }
    ]
  },
  {
    "id": 1033,
    "slug": "how-to-create-a-scheduled-sox-compliance-report",
    "title": "How To Create A Scheduled Sox Compliance Report",
    "excerpt": "Learn how to how to create a scheduled sox compliance report.",
    "content": "# 23). How To Create A Scheduled Sox Compliance Report\r\n\r\nStep 1: Navigate to the SOX Compliance\r\n\r\nClick Analytics and Select the SOX Compliance.\r\n\r\n![Step 1](/images/articles/1033-how-to-create-a-scheduled-sox-compliance-report/step1.png)\r\n\r\n---\r\n\r\nStep 2: Open Schedule Configuration\r\n\r\nClick Schedules & History. In the top right corner, click the New Schedule to open the schedule configuration window.\r\n\r\n![Step 2](/images/articles/1033-how-to-create-a-scheduled-sox-compliance-report/step2.png)\r\n\r\n---\r\n\r\nStep 3: Configure Schedule Details\r\n\r\nEnter the schedule name. Select the SAP system and report frequency. Configure the execution time and delivery of preferences.\r\n\r\n![Step 3](/images/articles/1033-how-to-create-a-scheduled-sox-compliance-report/step3.png)\r\n\r\n---\r\n\r\nStep 4: Create the Schedule\r\n\r\nClick Create Schedule.\r\n\r\n",
    "categoryId": "sox-compliance",
    "steps": [
      {
        "title": "Navigate SOX Compliance",
        "action": "Navigate to the SOX Compliance Click Analytics and Select the SOX Compliance.",
        "image": [
          "/images/articles/1033-how-to-create-a-scheduled-sox-compliance-report/step1.png"
        ]
      },
      {
        "title": "Open Schedule Configuration",
        "action": "Open Schedule Configuration Click Schedules & History. In the top right corner, click the New Schedule to open the schedule configuration window.",
        "image": [
          "/images/articles/1033-how-to-create-a-scheduled-sox-compliance-report/step2.png"
        ]
      },
      {
        "title": "Configure Schedule Details",
        "action": "Configure Schedule Details Enter the schedule name. Select the SAP system and report frequency. Configure the execution time and delivery of preferences.",
        "image": [
          "/images/articles/1033-how-to-create-a-scheduled-sox-compliance-report/step3.png"
        ]
      },
      {
        "title": "Create Schedule Click",
        "action": "Create the Schedule Click Create Schedule.",
        "image": []
      }
    ]
  },
  {
    "id": 1034,
    "slug": "how-to-generate-sox-compliance-report",
    "title": "How To Generate Sox Compliance Report",
    "excerpt": "Learn how to how to generate sox compliance report.",
    "content": "# 22). How To Generate Sox Compliance Report\r\n\r\nStep 1: Navigate to the SOX Compliance\r\n\r\nClick Analytics and Select the SOX Compliance.\r\n\r\n![Step 1](/images/articles/1034-how-to-generate-sox-compliance-report/step1.png)\r\n\r\n---\r\n\r\nStep 2: Click on Generate\r\n\r\nClick the Generate Button on the top right corner.\r\n\r\n![Step 2](/images/articles/1034-how-to-generate-sox-compliance-report/step2.png)\r\n\r\n---\r\n\r\nStep 3: Click Generate Now\r\n\r\nSelect the SAP System and all the required details. Click Generate Now.\r\n\r\n![Step 3](/images/articles/1034-how-to-generate-sox-compliance-report/step3.png)\r\n\r\n---\r\n\r\nThe SOX Compliance Report is generated and delivered according to the selected options.\r\n\r\n",
    "categoryId": "sox-compliance",
    "steps": [
      {
        "title": "Navigate SOX Compliance",
        "action": "Navigate to the SOX Compliance Click Analytics and Select the SOX Compliance.",
        "image": [
          "/images/articles/1034-how-to-generate-sox-compliance-report/step1.png"
        ]
      },
      {
        "title": "Click Generate Click",
        "action": "Click on Generate Click the Generate Button on the top right corner.",
        "image": [
          "/images/articles/1034-how-to-generate-sox-compliance-report/step2.png"
        ]
      },
      {
        "title": "Click Generate Now",
        "action": "Click Generate Now Select the SAP System and all the required details. Click Generate Now. The SOX Compliance Report is generated and delivered according to the selected options.",
        "image": [
          "/images/articles/1034-how-to-generate-sox-compliance-report/step3.png"
        ]
      }
    ]
  },
  {
    "id": 1035,
    "slug": "how-to-view-the-audit-logs",
    "title": "How To View The Audit Logs",
    "excerpt": "Learn how to how to view the audit logs.",
    "content": "# 20). How To View The Audit Logs\r\n\r\nStep 1: Navigate to Audit Logs\r\n\r\nClick on Analytics. Select the Audit Logs.\r\n\r\n![Step 1](/images/articles/1035-how-to-view-the-audit-logs/step1.png)\r\n\r\n---\r\n\r\nStep 2: View Audit Log Entries\r\n\r\nReview the audit log list to see recorded activities like Timestamp, Application, Module, etc.\r\n\r\n![Step 2](/images/articles/1035-how-to-view-the-audit-logs/step2.png)\r\n\r\n---\r\n\r\nStep 3: View Audit Log Details\r\n\r\nClick a log entry to open the Audit Log Detail panel\r\n\r\n![Step 3](/images/articles/1035-how-to-view-the-audit-logs/step3.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "sox-compliance",
    "steps": [
      {
        "title": "Navigate Audit Logs",
        "action": "Navigate to Audit Logs Click on Analytics. Select the Audit Logs.",
        "image": [
          "/images/articles/1035-how-to-view-the-audit-logs/step1.png"
        ]
      },
      {
        "title": "View Audit Log",
        "action": "View Audit Log Entries Review the audit log list to see recorded activities like Timestamp, Application, Module, etc.",
        "image": [
          "/images/articles/1035-how-to-view-the-audit-logs/step2.png"
        ]
      },
      {
        "title": "View Audit Log",
        "action": "View Audit Log Details Click a log entry to open the Audit Log Detail panel",
        "image": [
          "/images/articles/1035-how-to-view-the-audit-logs/step3.png"
        ]
      }
    ]
  },
  {
    "id": 1036,
    "slug": "how-to-view-the-audit-workspace",
    "title": "How To View The Audit Workspace",
    "excerpt": "Learn how to how to view the audit workspace.",
    "content": "# 19). How To View The Audit Workspace\r\n\r\nStep 1. Navigate to Audit Workspace\r\n\r\nClick on Analytics. Select the Audit Workspace.\r\n\r\n![Step 1](/images/articles/1036-how-to-view-the-audit-workspace/step1.png)\r\n\r\n---\r\n\r\nStep 2. Select a Request\r\n\r\nChoose a request from the request list to view its audit information.\r\n\r\n![Step 2](/images/articles/1036-how-to-view-the-audit-workspace/step2.png)\r\n\r\n---\r\n\r\nStep 3. Review Request Details\r\n\r\nView access identity, request information, approval status, and access window.\r\n\r\nStep 4. Review AI Risk Assessment\r\n\r\nAnalyze the AI-generated risk score, summary, and transactions used.\r\n\r\nStep 5. Review Audit Information\r\n\r\nUse the Timeline, Approval Trail, SAP Logs, and Notes tabs to review audit-related details.\r\n\r\n",
    "categoryId": "sox-compliance",
    "steps": [
      {
        "title": "Navigate Audit Workspace",
        "action": "Navigate to Audit Workspace Click on Analytics. Select the Audit Workspace.",
        "image": [
          "/images/articles/1036-how-to-view-the-audit-workspace/step1.png"
        ]
      },
      {
        "title": "Select Request Choose",
        "action": "Select a Request Choose a request from the request list to view its audit information.",
        "image": [
          "/images/articles/1036-how-to-view-the-audit-workspace/step2.png"
        ]
      },
      {
        "title": "Review Request Details",
        "action": "Review Request Details View access identity, request information, approval status, and access window.",
        "image": []
      },
      {
        "title": "Review AI Risk",
        "action": "Review AI Risk Assessment Analyze the AI-generated risk score, summary, and transactions used.",
        "image": []
      },
      {
        "title": "Review Audit Information",
        "action": "Review Audit Information Use the Timeline, Approval Trail, SAP Logs, and Notes tabs to review audit-related details.",
        "image": []
      }
    ]
  },
  {
    "id": 1037,
    "slug": "how-to-view-the-sox-compliance-dashboard",
    "title": "How To View The Sox Compliance Dashboard",
    "excerpt": "Learn how to how to view the sox compliance dashboard.",
    "content": "# 21). How To View The Sox Compliance Dashboard\r\n\r\nStep 1: Navigate to the SOX Compliance Dashboard\r\n\r\nClick Analytics and Select the SOX Compliance.\r\n\r\n![Step 1](/images/articles/1037-how-to-view-the-sox-compliance-dashboard/step1.png)\r\n\r\n---\r\n\r\nStep 2:  Review Compliance Information\r\n\r\nReview the compliance summary displayed on the dashboard. Scroll down to view risk findings, user violations, compliance coverage, firefighter activities, and audit information.\r\n\r\n![Step 2](/images/articles/1037-how-to-view-the-sox-compliance-dashboard/step2.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "sox-compliance",
    "steps": [
      {
        "title": "Navigate SOX Compliance",
        "action": "Navigate to the SOX Compliance Dashboard Click Analytics and Select the SOX Compliance.",
        "image": [
          "/images/articles/1037-how-to-view-the-sox-compliance-dashboard/step1.png"
        ]
      },
      {
        "title": "Review Compliance Information",
        "action": "Review Compliance Information Review the compliance summary displayed on the dashboard. Scroll down to view risk findings, user violations, compliance coverage, firefighter activities, and audit information.",
        "image": [
          "/images/articles/1037-how-to-view-the-sox-compliance-dashboard/step2.png"
        ]
      }
    ]
  },
  {
    "id": 1038,
    "slug": "how-to-view-the-stored-audit-logs",
    "title": "How To View The Stored Audit Logs",
    "excerpt": "Learn how to how to view the stored audit logs.",
    "content": "# 18). How To View The Stored Audit Logs\r\n\r\nStep 1: Navigate to Stored Audit Logs\r\n\r\nClick on Analytics and Select Stored Audit Logs.\r\n\r\n![Step 1](/images/articles/1038-how-to-view-the-stored-audit-logs/step1.png)\r\n\r\n---\r\n\r\nStep 2: Review Audit Logs\r\n\r\nView SAP audit log entries and event details.\r\n\r\n![Step 2](/images/articles/1038-how-to-view-the-stored-audit-logs/step2.png)\r\n\r\n---\r\n\r\nStep 3: Filter the Log data\r\n\r\nUse the available filters to refine log results.\r\n\r\nStep 4: Analyze Log Information\r\n\r\nReview user activities, event messages, and audit records.\r\n\r\n",
    "categoryId": "sox-compliance",
    "steps": [
      {
        "title": "Navigate Stored Audit",
        "action": "Navigate to Stored Audit Logs Click on Analytics and Select Stored Audit Logs.",
        "image": [
          "/images/articles/1038-how-to-view-the-stored-audit-logs/step1.png"
        ]
      },
      {
        "title": "Review Audit Logs",
        "action": "Review Audit Logs View SAP audit log entries and event details.",
        "image": [
          "/images/articles/1038-how-to-view-the-stored-audit-logs/step2.png"
        ]
      },
      {
        "title": "Filter Log Data",
        "action": "Filter the Log data Use the available filters to refine log results.",
        "image": []
      },
      {
        "title": "Analyze Log Information",
        "action": "Analyze Log Information Review user activities, event messages, and audit records.",
        "image": []
      }
    ]
  },
  {
    "id": 1039,
    "slug": "how-to-connect-a-new-sap-system",
    "title": "How To Connect A New Sap System",
    "excerpt": "Learn how to how to connect a new sap system.",
    "content": "# 28). How To Connect A New Sap System\r\n\r\nStep 1: Navigate to the SAP Systems Page\r\n\r\nNavigate to Operations and Select SAP Systems.\r\n\r\n![Step 1](/images/articles/1039-how-to-connect-a-new-sap-system/step1.png)\r\n\r\n---\r\n\r\nStep 2: Open the Connect System Window\r\n\r\nOn the SAP Systems page, click + Connect button on the top right corner.\r\n\r\n![Step 2](/images/articles/1039-how-to-connect-a-new-sap-system/step2.png)\r\n\r\n---\r\n\r\nStep 3: Configure the SAP System\r\n\r\nEnter the required system details, SAP connection information, and credentials. Click Create System.\r\n\r\n![Step 3](/images/articles/1039-how-to-connect-a-new-sap-system/step3.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "sap-systems",
    "steps": [
      {
        "title": "Navigate SAP Systems",
        "action": "Navigate to the SAP Systems Page Navigate to Operations and Select SAP Systems.",
        "image": [
          "/images/articles/1039-how-to-connect-a-new-sap-system/step1.png"
        ]
      },
      {
        "title": "Open Connect System",
        "action": "Open the Connect System Window On the SAP Systems page, click + Connect button on the top right corner.",
        "image": [
          "/images/articles/1039-how-to-connect-a-new-sap-system/step2.png"
        ]
      },
      {
        "title": "Configure SAP System",
        "action": "Configure the SAP System Enter the required system details, SAP connection information, and credentials. Click Create System.",
        "image": [
          "/images/articles/1039-how-to-connect-a-new-sap-system/step3.png"
        ]
      }
    ]
  },
  {
    "id": 1040,
    "slug": "how-to-test-the-sap-system-connection",
    "title": "How To Test The Sap System Connection",
    "excerpt": "Learn how to how to test the sap system connection.",
    "content": "# 27). How To Test The Sap System Connection\r\n\r\nStep 1: Navigate to the SAP Systems Page\r\n\r\nNavigate to Operations and Select SAP Systems.\r\n\r\n![Step 1](/images/articles/1040-how-to-test-the-sap-system-connection/step1.png)\r\n\r\n---\r\n\r\nStep 2: Test the Connection\r\n\r\nOn the SAP Systems page, click Test for the required SAP system.\r\n\r\n![Step 2](/images/articles/1040-how-to-test-the-sap-system-connection/step2.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "sap-systems",
    "steps": [
      {
        "title": "Navigate SAP Systems",
        "action": "Navigate to the SAP Systems Page Navigate to Operations and Select SAP Systems.",
        "image": [
          "/images/articles/1040-how-to-test-the-sap-system-connection/step1.png"
        ]
      },
      {
        "title": "Test Connection SAP",
        "action": "Test the Connection On the SAP Systems page, click Test for the required SAP system.",
        "image": [
          "/images/articles/1040-how-to-test-the-sap-system-connection/step2.png"
        ]
      }
    ]
  },
  {
    "id": 1041,
    "slug": "how-to-view-the-sap-logs-of-the-request",
    "title": "How To View The Sap Logs Of The Request",
    "excerpt": "Learn how to how to view the sap logs of the request.",
    "content": "# 13). How To View The Sap Logs Of The Request\r\n\r\nStep 1: Click Workflow from the top navigation menu and Select My Requests.\r\n\r\n![Step 1](/images/articles/1041-how-to-view-the-sap-logs-of-the-request/step1.png)\r\n\r\n---\r\n\r\nStep 2: Click on the Logs button near the right corner of the My Requests page.\r\n\r\n![Step 2](/images/articles/1041-how-to-view-the-sap-logs-of-the-request/step2.png)\r\n\r\n---\r\n\r\nStep 3: The SAP LOGS provides a consolidated view of system logs and\r\n\r\nuser activities with filtering and severity tracking options.\r\n\r\n![Step 3](/images/articles/1041-how-to-view-the-sap-logs-of-the-request/step3.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "sap-systems",
    "steps": [
      {
        "title": "Click Workflow Top",
        "action": "Click Workflow from the top navigation menu and Select My Requests.",
        "image": [
          "/images/articles/1041-how-to-view-the-sap-logs-of-the-request/step1.png"
        ]
      },
      {
        "title": "Click Logs Button",
        "action": "Click on the Logs button near the right corner of the My Requests page.",
        "image": [
          "/images/articles/1041-how-to-view-the-sap-logs-of-the-request/step2.png"
        ]
      },
      {
        "title": "SAP LOGS Provides",
        "action": "The SAP LOGS provides a consolidated view of system logs and user activities with filtering and severity tracking options.",
        "image": [
          "/images/articles/1041-how-to-view-the-sap-logs-of-the-request/step3.png"
        ]
      }
    ]
  },
  {
    "id": 1042,
    "slug": "how-to-view-the-sap-system-details",
    "title": "How To View The Sap System Details",
    "excerpt": "Learn how to how to view the sap system details.",
    "content": "# 25). How To View The Sap System Details\r\n\r\nStep 1: Navigate to the SAP Systems Page\r\n\r\nNavigate to Operations and Select SAP Systems.\r\n\r\n![Step 1](/images/articles/1042-how-to-view-the-sap-system-details/step1.png)\r\n\r\n---\r\n\r\nStep 2: Open the System Details\r\n\r\nOn the SAP Systems page, locate the required SAP system. Click Manage.\r\n\r\n![Step 2](/images/articles/1042-how-to-view-the-sap-system-details/step2.png)\r\n\r\n---\r\n\r\nStep 3: Review the System Configuration\r\n\r\nReview the system information, OData configuration, configured modules, and assigned approvers.\r\n\r\n![Step 3](/images/articles/1042-how-to-view-the-sap-system-details/step3.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "sap-systems",
    "steps": [
      {
        "title": "Navigate SAP Systems",
        "action": "Navigate to the SAP Systems Page Navigate to Operations and Select SAP Systems.",
        "image": [
          "/images/articles/1042-how-to-view-the-sap-system-details/step1.png"
        ]
      },
      {
        "title": "Open System Details",
        "action": "Open the System Details On the SAP Systems page, locate the required SAP system. Click Manage.",
        "image": [
          "/images/articles/1042-how-to-view-the-sap-system-details/step2.png"
        ]
      },
      {
        "title": "Review System Configuration",
        "action": "Review the System Configuration Review the system information, OData configuration, configured modules, and assigned approvers.",
        "image": [
          "/images/articles/1042-how-to-view-the-sap-system-details/step3.png"
        ]
      }
    ]
  },
  {
    "id": 1043,
    "slug": "how-to-view-the-sap-system-overview",
    "title": "How To View The Sap System Overview",
    "excerpt": "Learn how to how to view the sap system overview.",
    "content": "# 26). How To View The Sap System Overview\r\n\r\nStep 1: Navigate to the SAP Systems Page\r\n\r\nNavigate to Operations and Select SAP Systems.\r\n\r\n![Step 1](/images/articles/1043-how-to-view-the-sap-system-overview/step1.png)\r\n\r\n---\r\n\r\nStep 2: Open the System Overview\r\n\r\nOn the SAP Systems page, click Overview for the required system.\r\n\r\n![Step 2](/images/articles/1043-how-to-view-the-sap-system-overview/step2.png)\r\n\r\n---\r\n\r\nStep 3: Review the System Status\r\n\r\nReview the synchronization status, SAP call history, and system health information. Click Health Check to verify the system's connectivity if required.\r\n\r\n![Step 3](/images/articles/1043-how-to-view-the-sap-system-overview/step3.png)\r\n\r\n---\r\n\r\n",
    "categoryId": "sap-systems",
    "steps": [
      {
        "title": "Navigate SAP Systems",
        "action": "Navigate to the SAP Systems Page Navigate to Operations and Select SAP Systems.",
        "image": [
          "/images/articles/1043-how-to-view-the-sap-system-overview/step1.png"
        ]
      },
      {
        "title": "Open System Overview",
        "action": "Open the System Overview On the SAP Systems page, click Overview for the required system.",
        "image": [
          "/images/articles/1043-how-to-view-the-sap-system-overview/step2.png"
        ]
      },
      {
        "title": "Review System Status",
        "action": "Review the System Status Review the synchronization status, SAP call history, and system health information. Click Health Check to verify the system's connectivity if required.",
        "image": [
          "/images/articles/1043-how-to-view-the-sap-system-overview/step3.png"
        ]
      }
    ]
  }
];
