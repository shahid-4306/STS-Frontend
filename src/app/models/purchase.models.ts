// // /** Types for the Purchase module. Kept separate so the Sales models file is untouched. */

// // export interface Supplier {
// //   _id: string;
// //   displayId: string;
// //   fullName: string;
// //   city: string;
// //   phone: string;
// //   createdAt?: string;
// //   /** all derived from the supplier ledger */
// //   arrears: number;
// //   advance: number;
// //   balance: number;
// //   totalPurchases: number;
// //   totalPaid: number;
// // }

// // export interface PurchaseAccount {
// //   _id: string;
// //   displayId: string;
// //   ownerType: 'company' | 'supplier';
// //   supplierId: string | null;
// //   supplierName?: string;
// //   title: string;
// //   bankName: string;
// //   accountNumber: string;
// //   openingBalance: number;
// //   isActive: boolean;
// //   totalSent?: number;
// //   totalReceived?: number;
// //   paymentCount?: number;
// //   balance?: number;
// // }

// // export interface PurchaseItem {
// //   bagName: string;
// //   rate: number;
// //   quantity: number;
// //   total: number;
// // }

// // export interface PurchasePaymentRec {
// //   _id: string;
// //   displayId: string;
// //   purchaseId: string;
// //   supplierId: string;
// //   dayKey: string;
// //   amount: number;
// //   method: string;
// //   senderAccountId: string;
// //   receiverAccountId: string;
// //   senderAccount: PurchaseAccount | null;
// //   receiverAccount: PurchaseAccount | null;
// //   reference: string;
// //   remarks: string;
// //   status: 'active' | 'void';
// //   purchaseDisplayId?: string;
// //   supplier?: { _id: string; fullName: string; city: string } | null;
// // }

// // export interface PurchaseInvoice {
// //   _id: string;
// //   displayId: string;
// //   supplierId: string;
// //   supplier: {
// //     _id: string;
// //     displayId: string;
// //     fullName: string;
// //     city: string;
// //     phone: string;
// //   } | null;
// //   dayKey: string;
// //   items: PurchaseItem[];
// //   remarks: string;
// //   status: 'active' | 'void';
// //   revision: number;
// //   previousBalance: number;
// //   previousArrears: number;
// //   previousAdvance: number;
// //   advanceAdjusted: number;
// //   subtotal: number;
// //   grandTotal: number;
// //   paidAmount: number;
// //   outstanding: number;
// //   closingArrears: number;
// //   closingAdvance: number;
// //   paymentStatus: 'unpaid' | 'partial' | 'settled';
// //   payments: PurchasePaymentRec[];
// // }

// // export interface PurchaseContext {
// //   supplier: Supplier;
// //   supplierAccounts: PurchaseAccount[];
// //   companyAccounts: PurchaseAccount[];
// // }

// // export interface LedgerRow {
// //   _id: string;
// //   dayKey: string;
// //   type: 'opening' | 'adjustment' | 'purchase' | 'payment';
// //   refDisplayId: string;
// //   description: string;
// //   debit: number;
// //   credit: number;
// //   status: 'active' | 'reversed';
// //   reversalReason: string;
// //   runningBalance: number | null;
// // }

// // export interface SupplierLedger {
// //   supplier: Supplier;
// //   openingBalance: number;
// //   entries: LedgerRow[];
// //   totals: { debit: number; credit: number };
// //   closingBalance: number;
// // }

// // export interface PaymentInput {
// //   amount: number;
// //   date: string;
// //   method: string;
// //   senderAccountId: string;
// //   receiverAccountId: string;
// //   reference: string;
// //   remarks?: string;
// // }

// // export interface PurchaseSummary {
// //   from: string | null;
// //   to: string | null;
// //   totals: {
// //     invoiceCount: number;
// //     paymentCount: number;
// //     totalPurchases: number;
// //     totalPayments: number;
// //     totalQuantity: number;
// //     averageInvoice: number;
// //     netChange: number;
// //     supplierCount: number;
// //   };
// //   byDay: {
// //     dayKey: string;
// //     invoices: number;
// //     purchases: number;
// //     payments: number;
// //   }[];
// //   bySupplier: {
// //     supplierId: string;
// //     name: string;
// //     city: string;
// //     invoices: number;
// //     purchases: number;
// //     paid: number;
// //     arrears: number;
// //     advance: number;
// //   }[];
// //   byBag: {
// //     bagName: string;
// //     quantity: number;
// //     amount: number;
// //     avgRate: number;
// //     invoices: number;
// //   }[];
// //   byMethod: { method: string; count: number; amount: number }[];
// //   bySenderAccount: {
// //     accountId: string;
// //     title: string;
// //     bankName: string;
// //     count: number;
// //     amount: number;
// //   }[];
// //   byReceiverAccount: {
// //     accountId: string;
// //     title: string;
// //     bankName: string;
// //     count: number;
// //     amount: number;
// //   }[];
// //   outstanding: {
// //     totalArrears: number;
// //     totalAdvance: number;
// //     suppliersWithArrears: number;
// //   };
// // }

// // export interface PurchaseDaily {
// //   date: string;
// //   purchases: PurchaseInvoice[];
// //   payments: {
// //     _id: string;
// //     displayId: string;
// //     purchaseDisplayId: string;
// //     supplier: string;
// //     amount: number;
// //     method: string;
// //     reference: string;
// //     senderAccount: string;
// //     receiverAccount: string;
// //   }[];
// //   items: PurchaseSummary['byBag'];
// //   totals: PurchaseSummary['totals'];
// //   bySupplier: PurchaseSummary['bySupplier'];
// //   byMethod: PurchaseSummary['byMethod'];
// //   payablesAsOfDate: { arrears: number; advance: number };
// // }

// // export const PAYMENT_METHODS = [
// //   'Cash',
// //   'Bank Transfer',
// //   'Cheque',
// //   'Online',
// //   'Other',
// // ];

// /** Types for the Purchase module. Kept separate so the Sales models file is untouched. */

// export interface Supplier {
//   _id: string;
//   displayId: string;
//   fullName: string;
//   city: string;
//   phone: string;
//   createdAt?: string;
//   /** all derived from the supplier ledger */
//   arrears: number;
//   advance: number;
//   balance: number;
//   totalPurchases: number;
//   totalPaid: number;
// }

// export interface PurchaseAccount {
//   _id: string;
//   displayId: string;
//   ownerType: 'company' | 'supplier';
//   supplierId: string | null;
//   supplierName?: string;
//   title: string;
//   bankName: string;
//   accountNumber: string;
//   openingBalance: number;
//   isActive: boolean;
//   totalSent?: number;
//   totalReceived?: number;
//   paymentCount?: number;
//   balance?: number;
// }

// export interface PurchaseItem {
//   bagName: string;
//   rate: number;
//   quantity: number;
//   total: number;
// }

// export interface PurchasePaymentRec {
//   _id: string;
//   displayId: string;
//   purchaseId: string;
//   supplierId: string;
//   dayKey: string;
//   amount: number;
//   method: string;
//   senderAccountId: string;
//   receiverAccountId: string;
//   senderAccount: PurchaseAccount | null;
//   receiverAccount: PurchaseAccount | null;
//   reference: string;
//   remarks: string;
//   status: 'active' | 'void';
//   purchaseDisplayId?: string;
//   purchaseDayKey?: string;
//   supplier?: { _id: string; fullName: string; city: string } | null;
//   voidedAt?: string | null;
//   voidReason?: string;
//   createdAt?: string;
// }

// /** Response of the unified account-transactions list (GET /purchase-payments). */
// export interface AccountTransactionList {
//   payments: PurchasePaymentRec[];
//   total: number;
//   count: number;
//   activeCount?: number;
//   truncated: boolean;
//   /** live totals of the filtered account (only when accountId is given) */
//   account?: PurchaseAccount | null;
// }

// /** Server-derived payable figures of one purchase invoice. */
// export interface InvoicePayable {
//   to: string;
//   purchaseAmount: number;
//   previousBalance: number;
//   totalPayable: number;
//   paid: number;
//   remaining: number;
//   advance: number;
//   status: 'payable' | 'paid' | 'advance' | 'void';
//   message: string;
//   current: { arrears: number; advance: number; balance: number } | null;
// }

// export interface PurchaseInvoice {
//   _id: string;
//   displayId: string;
//   supplierId: string;
//   supplier: {
//     _id: string;
//     displayId: string;
//     fullName: string;
//     city: string;
//     phone: string;
//   } | null;
//   dayKey: string;
//   items: PurchaseItem[];
//   remarks: string;
//   status: 'active' | 'void';
//   revision: number;
//   previousBalance: number;
//   previousArrears: number;
//   previousAdvance: number;
//   advanceAdjusted: number;
//   subtotal: number;
//   grandTotal: number;
//   paidAmount: number;
//   outstanding: number;
//   closingArrears: number;
//   closingAdvance: number;
//   paymentStatus: 'unpaid' | 'partial' | 'settled';
//   payable?: InvoicePayable;
//   payments: PurchasePaymentRec[];
// }

// export interface PurchaseContext {
//   supplier: Supplier;
//   supplierAccounts: PurchaseAccount[];
//   companyAccounts: PurchaseAccount[];
// }

// export interface LedgerRow {
//   _id: string;
//   dayKey: string;
//   type: 'opening' | 'adjustment' | 'purchase' | 'payment';
//   refDisplayId: string;
//   description: string;
//   debit: number;
//   credit: number;
//   status: 'active' | 'reversed';
//   reversalReason: string;
//   runningBalance: number | null;
// }

// export interface SupplierLedger {
//   supplier: Supplier;
//   openingBalance: number;
//   entries: LedgerRow[];
//   totals: { debit: number; credit: number };
//   closingBalance: number;
// }

// export interface PaymentInput {
//   amount: number;
//   date: string;
//   method: string;
//   senderAccountId: string;
//   receiverAccountId: string;
//   reference: string;
//   remarks?: string;
// }

// export interface PurchaseSummary {
//   from: string | null;
//   to: string | null;
//   totals: {
//     invoiceCount: number;
//     paymentCount: number;
//     totalPurchases: number;
//     totalPayments: number;
//     totalQuantity: number;
//     averageInvoice: number;
//     netChange: number;
//     supplierCount: number;
//   };
//   byDay: {
//     dayKey: string;
//     invoices: number;
//     purchases: number;
//     payments: number;
//   }[];
//   bySupplier: {
//     supplierId: string;
//     name: string;
//     city: string;
//     invoices: number;
//     purchases: number;
//     paid: number;
//     arrears: number;
//     advance: number;
//   }[];
//   byBag: {
//     bagName: string;
//     quantity: number;
//     amount: number;
//     avgRate: number;
//     invoices: number;
//   }[];
//   byMethod: { method: string; count: number; amount: number }[];
//   bySenderAccount: {
//     accountId: string;
//     title: string;
//     bankName: string;
//     count: number;
//     amount: number;
//   }[];
//   byReceiverAccount: {
//     accountId: string;
//     title: string;
//     bankName: string;
//     count: number;
//     amount: number;
//   }[];
//   outstanding: {
//     totalArrears: number;
//     totalAdvance: number;
//     suppliersWithArrears: number;
//   };
// }

// export interface PurchaseDaily {
//   date: string;
//   purchases: PurchaseInvoice[];
//   payments: {
//     _id: string;
//     displayId: string;
//     purchaseDisplayId: string;
//     supplier: string;
//     amount: number;
//     method: string;
//     reference: string;
//     senderAccount: string;
//     receiverAccount: string;
//   }[];
//   items: PurchaseSummary['byBag'];
//   totals: PurchaseSummary['totals'];
//   bySupplier: PurchaseSummary['bySupplier'];
//   byMethod: PurchaseSummary['byMethod'];
//   payablesAsOfDate: { arrears: number; advance: number };
// }

// export const PAYMENT_METHODS = [
//   'Cash',
//   'Bank Transfer',
//   'Cheque',
//   'Online',
//   'Other',
// ];
// /** Types for the Purchase module. Kept separate so the Sales models file is untouched. */

// export interface Supplier {
//   _id: string;
//   displayId: string;
//   fullName: string;
//   city: string;
//   phone: string;
//   createdAt?: string;
//   /** all derived from the supplier ledger */
//   arrears: number;
//   advance: number;
//   balance: number;
//   totalPurchases: number;
//   totalPaid: number;
// }

// export interface PurchaseAccount {
//   _id: string;
//   displayId: string;
//   ownerType: 'company' | 'supplier';
//   supplierId: string | null;
//   supplierName?: string;
//   title: string;
//   bankName: string;
//   accountNumber: string;
//   openingBalance: number;
//   isActive: boolean;
//   totalSent?: number;
//   totalReceived?: number;
//   paymentCount?: number;
//   balance?: number;
// }

// export interface PurchaseItem {
//   bagName: string;
//   rate: number;
//   quantity: number;
//   total: number;
// }

// export interface PurchasePaymentRec {
//   _id: string;
//   displayId: string;
//   purchaseId: string;
//   supplierId: string;
//   dayKey: string;
//   amount: number;
//   method: string;
//   senderAccountId: string;
//   receiverAccountId: string;
//   senderAccount: PurchaseAccount | null;
//   receiverAccount: PurchaseAccount | null;
//   reference: string;
//   remarks: string;
//   status: 'active' | 'void';
//   purchaseDisplayId?: string;
//   supplier?: { _id: string; fullName: string; city: string } | null;
// }

// export interface PurchaseInvoice {
//   _id: string;
//   displayId: string;
//   supplierId: string;
//   supplier: {
//     _id: string;
//     displayId: string;
//     fullName: string;
//     city: string;
//     phone: string;
//   } | null;
//   dayKey: string;
//   items: PurchaseItem[];
//   remarks: string;
//   status: 'active' | 'void';
//   revision: number;
//   previousBalance: number;
//   previousArrears: number;
//   previousAdvance: number;
//   advanceAdjusted: number;
//   subtotal: number;
//   grandTotal: number;
//   paidAmount: number;
//   outstanding: number;
//   closingArrears: number;
//   closingAdvance: number;
//   paymentStatus: 'unpaid' | 'partial' | 'settled';
//   payments: PurchasePaymentRec[];
// }

// export interface PurchaseContext {
//   supplier: Supplier;
//   supplierAccounts: PurchaseAccount[];
//   companyAccounts: PurchaseAccount[];
// }

// export interface LedgerRow {
//   _id: string;
//   dayKey: string;
//   type: 'opening' | 'adjustment' | 'purchase' | 'payment';
//   refDisplayId: string;
//   description: string;
//   debit: number;
//   credit: number;
//   status: 'active' | 'reversed';
//   reversalReason: string;
//   runningBalance: number | null;
// }

// export interface SupplierLedger {
//   supplier: Supplier;
//   openingBalance: number;
//   entries: LedgerRow[];
//   totals: { debit: number; credit: number };
//   closingBalance: number;
// }

// export interface PaymentInput {
//   amount: number;
//   date: string;
//   method: string;
//   senderAccountId: string;
//   receiverAccountId: string;
//   reference: string;
//   remarks?: string;
// }

// export interface PurchaseSummary {
//   from: string | null;
//   to: string | null;
//   totals: {
//     invoiceCount: number;
//     paymentCount: number;
//     totalPurchases: number;
//     totalPayments: number;
//     totalQuantity: number;
//     averageInvoice: number;
//     netChange: number;
//     supplierCount: number;
//   };
//   byDay: {
//     dayKey: string;
//     invoices: number;
//     purchases: number;
//     payments: number;
//   }[];
//   bySupplier: {
//     supplierId: string;
//     name: string;
//     city: string;
//     invoices: number;
//     purchases: number;
//     paid: number;
//     arrears: number;
//     advance: number;
//   }[];
//   byBag: {
//     bagName: string;
//     quantity: number;
//     amount: number;
//     avgRate: number;
//     invoices: number;
//   }[];
//   byMethod: { method: string; count: number; amount: number }[];
//   bySenderAccount: {
//     accountId: string;
//     title: string;
//     bankName: string;
//     count: number;
//     amount: number;
//   }[];
//   byReceiverAccount: {
//     accountId: string;
//     title: string;
//     bankName: string;
//     count: number;
//     amount: number;
//   }[];
//   outstanding: {
//     totalArrears: number;
//     totalAdvance: number;
//     suppliersWithArrears: number;
//   };
// }

// export interface PurchaseDaily {
//   date: string;
//   purchases: PurchaseInvoice[];
//   payments: {
//     _id: string;
//     displayId: string;
//     purchaseDisplayId: string;
//     supplier: string;
//     amount: number;
//     method: string;
//     reference: string;
//     senderAccount: string;
//     receiverAccount: string;
//   }[];
//   items: PurchaseSummary['byBag'];
//   totals: PurchaseSummary['totals'];
//   bySupplier: PurchaseSummary['bySupplier'];
//   byMethod: PurchaseSummary['byMethod'];
//   payablesAsOfDate: { arrears: number; advance: number };
// }

// export const PAYMENT_METHODS = [
//   'Cash',
//   'Bank Transfer',
//   'Cheque',
//   'Online',
//   'Other',
// ];

/** Types for the Purchase module. Kept separate so the Sales models file is untouched. */

export interface Supplier {
  _id: string;
  displayId: string;
  fullName: string;
  city: string;
  phone: string;
  createdAt?: string;
  /** all derived from the supplier ledger */
  arrears: number;
  advance: number;
  balance: number;
  totalPurchases: number;
  totalPaid: number;
}

export interface PurchaseAccount {
  _id: string;
  displayId: string;
  ownerType: 'company' | 'supplier';
  supplierId: string | null;
  supplierName?: string;
  title: string;
  bankName: string;
  accountNumber: string;
  openingBalance: number;
  isActive: boolean;
  totalSent?: number;
  totalReceived?: number;
  paymentCount?: number;
  balance?: number;
  /** true = typed in for ONE invoice only; never saved as an account record */
  temporary?: boolean;
}

/** Account details typed for a single invoice. Sent with the payment and kept in that invoice's Remarks. */
export interface TempAccountInput {
  title: string;
  bankName: string;
  accountNumber: string;
}

export interface PurchaseItem {
  bagName: string;
  rate: number;
  quantity: number;
  total: number;
}

export interface PurchasePaymentRec {
  _id: string;
  displayId: string;
  purchaseId: string;
  supplierId: string;
  dayKey: string;
  amount: number;
  method: string;
  senderAccountId: string;
  receiverAccountId: string;
  senderAccount: PurchaseAccount | null;
  receiverAccount: PurchaseAccount | null;
  reference: string;
  remarks: string;
  status: 'active' | 'void';
  purchaseDisplayId?: string;
  purchaseDayKey?: string;
  supplier?: { _id: string; fullName: string; city: string } | null;
  voidedAt?: string | null;
  voidReason?: string;
  createdAt?: string;
}

/** Response of the unified account-transactions list (GET /purchase-payments). */
export interface AccountTransactionList {
  payments: PurchasePaymentRec[];
  total: number;
  count: number;
  activeCount?: number;
  truncated: boolean;
  /** live totals of the filtered account (only when accountId is given) */
  account?: PurchaseAccount | null;
}

/** Server-derived payable figures of one purchase invoice. */
export interface InvoicePayable {
  to: string;
  purchaseAmount: number;
  previousBalance: number;
  totalPayable: number;
  paid: number;
  remaining: number;
  advance: number;
  status: 'payable' | 'paid' | 'advance' | 'void';
  message: string;
  current: { arrears: number; advance: number; balance: number } | null;
}

export interface PurchaseInvoice {
  _id: string;
  displayId: string;
  supplierId: string;
  supplier: {
    _id: string;
    displayId: string;
    fullName: string;
    city: string;
    phone: string;
  } | null;
  dayKey: string;
  items: PurchaseItem[];
  remarks: string;
  status: 'active' | 'void';
  revision: number;
  previousBalance: number;
  previousArrears: number;
  previousAdvance: number;
  advanceAdjusted: number;
  subtotal: number;
  grandTotal: number;
  paidAmount: number;
  outstanding: number;
  closingArrears: number;
  closingAdvance: number;
  paymentStatus: 'unpaid' | 'partial' | 'settled';
  payable?: InvoicePayable;
  payments: PurchasePaymentRec[];
}

export interface PurchaseContext {
  supplier: Supplier;
  supplierAccounts: PurchaseAccount[];
  companyAccounts: PurchaseAccount[];
}

export interface LedgerRow {
  _id: string;
  dayKey: string;
  type: 'opening' | 'adjustment' | 'purchase' | 'payment';
  refDisplayId: string;
  description: string;
  debit: number;
  credit: number;
  status: 'active' | 'reversed';
  reversalReason: string;
  runningBalance: number | null;
}

export interface SupplierLedger {
  supplier: Supplier;
  openingBalance: number;
  entries: LedgerRow[];
  totals: { debit: number; credit: number };
  closingBalance: number;
}

export interface PaymentInput {
  amount: number;
  date: string;
  method: string;
  senderAccountId: string;
  receiverAccountId: string;
  /** set instead of the matching *AccountId when the account was typed for this invoice only */
  senderTemp?: TempAccountInput;
  receiverTemp?: TempAccountInput;
  /** editing a payment whose account was never a saved record: keep it as is */
  keepAccounts?: boolean;
  reference: string;
  remarks?: string;
}

export interface PurchaseSummary {
  from: string | null;
  to: string | null;
  totals: {
    invoiceCount: number;
    paymentCount: number;
    totalPurchases: number;
    totalPayments: number;
    totalQuantity: number;
    averageInvoice: number;
    netChange: number;
    supplierCount: number;
  };
  byDay: {
    dayKey: string;
    invoices: number;
    purchases: number;
    payments: number;
  }[];
  bySupplier: {
    supplierId: string;
    name: string;
    city: string;
    invoices: number;
    purchases: number;
    paid: number;
    arrears: number;
    advance: number;
  }[];
  byBag: {
    bagName: string;
    quantity: number;
    amount: number;
    avgRate: number;
    invoices: number;
  }[];
  byMethod: { method: string; count: number; amount: number }[];
  bySenderAccount: {
    accountId: string;
    title: string;
    bankName: string;
    count: number;
    amount: number;
  }[];
  byReceiverAccount: {
    accountId: string;
    title: string;
    bankName: string;
    count: number;
    amount: number;
  }[];
  outstanding: {
    totalArrears: number;
    totalAdvance: number;
    suppliersWithArrears: number;
  };
}

export interface PurchaseDaily {
  date: string;
  purchases: PurchaseInvoice[];
  payments: {
    _id: string;
    displayId: string;
    purchaseDisplayId: string;
    supplier: string;
    amount: number;
    method: string;
    reference: string;
    senderAccount: string;
    receiverAccount: string;
  }[];
  items: PurchaseSummary['byBag'];
  totals: PurchaseSummary['totals'];
  bySupplier: PurchaseSummary['bySupplier'];
  byMethod: PurchaseSummary['byMethod'];
  payablesAsOfDate: { arrears: number; advance: number };
}

export const PAYMENT_METHODS = [
  'Cash',
  'Bank Transfer',
  'Cheque',
  'Online',
  'Other',
];
