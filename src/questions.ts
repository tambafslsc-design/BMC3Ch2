export interface Question {
  questionNumber: number;
  reference: string;
  text: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const questions: Question[] = [
  {
    questionNumber: 1,
    reference: "BAFS600C3Ch2-1",
    text: "Which of the following descriptions about credit cards is correct?",
    options: {
      A: "Commission is charged from the cardholder on each purchase.",
      B: "Consumers must repay all the amount owed each month.",
      C: "An interest is charged by the credit card companies on the remaining balance of the outstanding amount.",
      D: "There is no upper limit that credit card users can borrow."
    },
    answer: "C",
    explanation: "If a consumer pays by a credit card and does not repay the entire amount he/she owes by the end of each month, he/she will need to pay interests for the outstanding amount to the institution. A is incorrect. No commission is charged for the use of credit cards for payment. Please note that commission is usually charged on a yearly basis since one registers for a credit card. B is incorrect. Consumers can choose to repay a minimum amount of money each month. Yet, interest is calculated on the outstanding balance. D is incorrect. There is an upper limit, which is called a credit limit, given to consumers based on the credit terms and agreements between the institution and the consumers."
  },
  {
    questionNumber: 2,
    reference: "BAFS600C3Ch2-2",
    text: "Which of the following statements about credit cards is/are correct? (1) A credit limit is pre-defined. (2) Credit card is a kind of non-revolving credit. (3) Interests will not be charged on the remaining balance if minimum payment is made.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "A",
    explanation: "(1) is correct. The credit limit restricts the amount of money that credit card users can borrow. (2) is incorrect. Credit card is a type of revolving consumer credit which allows people to borrow money up to a pre-approved amount. (3) is incorrect. Interests will still be charged on the outstanding balance even if the minimum payment is made."
  },
  {
    questionNumber: 3,
    reference: "BAFS600C3Ch2-3",
    text: "Which of the following is/are the disadvantage(s) of using credit cards? (1) It is not accepted worldwide. (2) Cardholders may suffer huge losses if the cards are stolen. (3) The interest rate charged on the remaining balance is high.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "D",
    explanation: "(1) is incorrect. Credit cards are widely accepted all over the world. People can use credit cards for payment in different countries. (2) is correct. The thieves who steal the cards can make use of them to buy expensive items. Cardholders may suffer huge losses. (3) is correct. Generally, the interest rate charged on the remaining balance is high as the risk of bad debts for the issuing institute is high."
  },
  {
    questionNumber: 4,
    reference: "BAFS600C3Ch2-4",
    text: "Which of the following are the advantages of using credit cards? (1) Consumers do not need to carry a large amount of cash. (2) Consumers can pay using whatever currencies with a fixed exchange rate. (3) Consumers can build a good credit history if they use the card properly.",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "B",
    explanation: "(1) is correct. As consumers can pay by credit cards, they need not bring a large amount of cash with them. (2) is incorrect. Most of the exchange rates fluctuate with the market rates. (3) is correct. If most of the time customers repay debts on time, good credit records can be built so that they can obtain loans or apply for new credit cards more easily."
  },
  {
    questionNumber: 5,
    reference: "BAFS600C3Ch2-5",
    text: "Which of the following is/are the benefit(s) consumers can enjoy when using credit cards? (1) They can purchase goods or services without paying cash instantly. (2) They can repay less money to the financial institutions. (3) They can enjoy special privileges when they pay with credit cards.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "C",
    explanation: "(1) is correct. With a credit card, cardholders can buy goods or services up to a pre-approved amount instantly. It is extremely helpful when they face emergencies or do not bring a large amount of money. (2) is incorrect. Cardholders do not enjoy any discounts received from the financial institutions. Instead, they need to pay the interest if there is any outstanding balance on the due date for repayment. (3) is correct. Cardholders receive special gifts or discounts when they purchase goods or services from shops that cooperate with the financial institutions. For example, some shops state that consumers enjoy 10% discount if they pay by certain credit cards."
  },
  {
    questionNumber: 6,
    reference: "BAFS600C3Ch2-6",
    text: "Which of the following about bank overdraft are INCORRECT? (1) Overdraft is a means to solve long-term funding. (2) The existence of bank overdraft facilities prevents a cheque from being dishonoured. (3) The predetermined limit of overdraft can be extended if consumers are in need.",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "B",
    explanation: "(1) is incorrect. Overdraft is not appropriate for long-term funding as the interest rate charged is quite high. More importantly, the interest is charged on a daily basis. (2) is correct. Some account holders issue cheques without a sufficient amount of money in their current accounts. The bank overdraft facilities prevent cheques from being dishonoured by allowing the account holders to draw money more than they have in their accounts. (3) is incorrect. Consumers cannot extend the pre-determined limit for the overdraft facilities."
  },
  {
    questionNumber: 7,
    reference: "BAFS600C3Ch2-7",
    text: "Which of the following are benefits of maintaining a good personal credit record? (1) The chance of applying for consumer credit successfully increases. (2) The cost of loans can be reduced. (3) It can increase the upper limit of 70% on mortgage loans.",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "A",
    explanation: "(1) is correct. A good personal credit record increases the credibility of an individual, thus it is easier for the person to obtain consumer credit. (2) is correct. With a good personal credit record, the interest rates charged to the applicants are lower. This reduces the costs of loans. (3) is incorrect. No matter how good an individual's personal credit record is, the upper limit cannot be extended because of the regulations and rules set."
  },
  {
    questionNumber: 8,
    reference: "BAFS600C3Ch2-8",
    text: "Which of the following are possible factors for a bank to reject the application of credit cards by an individual? (1) level of outstanding debts (2) record of bankruptcy (3) past delinquency",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "D",
    explanation: "(1) is correct. A low outstanding balance increases an individual's credit score, or vice versa. (2) is correct. Once an individual goes bankrupt, he/she would have a low credit score. (3) is correct. Delinquency lowers an individual's credit score."
  },
  {
    questionNumber: 9,
    reference: "BAFS600C3Ch2-9",
    text: "Which of the following is the most appropriate measure for an individual to maintain a good credit rating?",
    options: {
      A: "do not use any consumer credit for consumption",
      B: "compare the cash inflow with cash outflow before consumption to avoid overspending",
      C: "do not apply for credit cards",
      D: "pay all bills three months before the due day"
    },
    answer: "B",
    explanation: "Comparing cash inflow with cash outflow is a part of preparing a budget. This helps avoid overspending, which in turn helps maintain a good personal credit record. A is incorrect. Using consumer credit is a convenient way for customers to buy expensive items. If individuals exercise self-control and use it with discipline, there are no problems. C is incorrect. Using credit cards carefully can reduce the need of carrying a large amount of cash along. D is incorrect. Repaying the owed amount too early may adversely affect the cash flow in hand."
  },
  {
    questionNumber: 10,
    reference: "BAFS600C3Ch2-10",
    text: "Which of the following are reasons for credit card companies to be more willing to issue credit cards to individuals with good personal credit records? (1) They are more likely to repay their debts on time. (2) The risk of default is lower. (3) They use credit cards less frequently and their outstanding balance is small.",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "A",
    explanation: "(1) and (2) are correct. Individuals with a good personal record are more likely to repay all their debts. The risk for credit card companies to suffer losses decreases. (3) is incorrect. Having a good personal credit record does not mean that they use credit cards less frequently but rather means only that cardholders repay their outstanding balance on time."
  },
  {
    questionNumber: 11,
    reference: "BAFS600C3Ch2-11",
    text: "Jack is a university student. Recently, he finds it difficult to maintain a good personal credit record and he has accumulated huge debts. Which of the following is not a piece of suitable advice for him?",
    options: {
      A: "use consumer credit with discipline",
      B: "compare the cash inflow with cash outflow before consumption to avoid overspending",
      C: "apply for more credit cards to repay for the debts",
      D: "plan for consumption"
    },
    answer: "C",
    explanation: "Applying for more credit cards (CRAs) does not help maintain one's personal credit record. Instead, the credit reference agencies (CRAs) may suspect that one is having great difficulties in repaying debts. A, B and D are incorrect. They are useful advice for Jack. They remind Jack to make a plan for consumption and avoid overspending."
  },
  {
    questionNumber: 12,
    reference: "BAFS600C3Ch2-12",
    text: "Jaliff is planning to buy a car. Which of the following consumer credit best suit(s) his need? (1) credit card (2) personal loan (3) bank overdraft",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "B",
    explanation: "(1) and (3) are incorrect. Confined by a pre-defined limit, the amount may not be enough for Jaliff to buy a car, as the price of which is usually a large sum. Also, using credit cards and the bank overdraft facilities usually incurs high interest. (2) is correct. Personal loans, such as car loans, best suit his need. Buying a car requires a large amount of money. Personal loans are easy to obtain and are offered at fixed, relatively low interest rates because the repayment of these loans are spread over a long period with fixed repayment schedules. The risk of bad debts to the bank is relatively low."
  },
  {
    questionNumber: 13,
    reference: "BAFS600C3Ch2-13",
    text: "Which of the following is/are the correct description(s) about credit cards? (1) The credit card operators are banks. (2) Consumers can purchase items on credit by using credit cards. (3) Once a credit card user makes the minimum payment, no more interests will be charged on the remaining balance.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (2) only",
      D: "(1), (2) and (3)"
    },
    answer: "B",
    explanation: "(1) is incorrect. Banks are credit card issuers, but not operators. Credit operators, to exemplify but a few, are companies like VISA, MasterCard, UnionPay and American Express. (2) is correct. Factually, it is the aim of credit cards to enable users to enjoy purchasing on credit. (3) is incorrect. Regardless of whether the minimum payment is made, interest will be charged if there is any outstanding balance."
  },
  {
    questionNumber: 14,
    reference: "BAFS600C3Ch2-14",
    text: "Why is it important for a person to have a good personal credit record? (1) The interest on remaining balance of credit cards can be exempted. (2) It is easier to obtain loans. (3) The interest rates charged on that person are likely to be lower.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (2) only",
      D: "(2) and (3) only"
    },
    answer: "D",
    explanation: "(1) is incorrect. Having a good personal credit record does not mean that interests on any remained balance can be exempted. If a person has remaining credit card balances, an interest has to be paid. (2) is correct. With good personal credit record, a person is abler to repay loans. Lenders are more willing to lend money to them. (3) is correct. The possibility of people with good credit record failing to pay is lower. Therefore, the interest rates charged are usually lower."
  },
  {
    questionNumber: 15,
    reference: "BAFS600C3Ch2-15",
    text: "Mr. Leung plans to purchase machines. He needs to pay a down payment. He is considering two ways to finance the purchase – by an instalment loan or credit cards. Which of the following is/are the advantage(s) of acquiring an instalment loan? (1) a lower total payment if Mr. Leung decides to prolong the repayment schedule (2) ease for Mr. Leung to follow the repayment schedule (3) a flexible repayment schedule",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "A",
    explanation: "(1) is incorrect. Total payment cannot be lowered. Only periodic repayments can be lowered if repayment schedule is prolonged. Note that interests charged may be higher. (2) is correct. As there is a fixed schedule, it is easier for customers to follow. (3) is incorrect. The repayment schedule is fixed. Mr. Leung has to repay the loan regularly."
  },
  {
    questionNumber: 16,
    reference: "BAFS600C3Ch2-16",
    text: "Which of the following are the benefits of using a credit card for purchases? (1) It is convenient because the cardholders need not to bring a large amount of cash. (2) Cardholders can enjoy discounts for some products. (3) Credit rating can be enhanced by applying more credit cards.",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "A",
    explanation: "(1) is correct. Using credit card reduces the need to carry a large amount of cash. (2) is correct. Cardholders are entitled to several benefits. For example, they can enjoy discounts for buying some products or gifts from the bank. (3) is incorrect. Applying more credit cards may damage the credit rating."
  }
];
