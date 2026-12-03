// // // // export interface ApiResponse<T> {
// // // //   success: boolean;
// // // //   message: string;
// // // //   data: T;
// // // //   errors?: any;
// // // // }

// // // // export interface Admin {
// // // //   id: string;
// // // //   email: string;
// // // // }

// // // // export interface Customer {
// // // //   _id: string;
// // // //   displayId: string;
// // // //   fullName: string;
// // // //   city: string;
// // // //   phone: string;
// // // //   createdAt: string;
// // // //   outstanding?: number;
// // // // }

// // // // export interface Product {
// // // //   _id: string;
// // // //   customerId: string;
// // // //   countNumber: string;
// // // //   type: string;
// // // //   description: string;
// // // //   qtyPerPacket: string;
// // // //   rate: number;
// // // //   createdAt: string;
// // // // }

// // // // export interface BillItem {
// // // //   productId: string;
// // // //   productName: string;
// // // //   qtyPerPacket: string;
// // // //   type: string;
// // // //   unitPrice: number;
// // // //   packets: number;
// // // //   /** packets x qty-per-packet, stored with the bill. Absent on bills saved before this existed. */
// // // //   totalQty?: number;
// // // //   total: number;
// // // //   /** Id of the named person group this line belongs to ('' / absent = no group). */
// // // //   groupId?: string;
// // // // }

// // // // /** A named person that a set of bill lines is grouped under. */
// // // // export interface BillGroup {
// // // //   groupId: string;
// // // //   personName: string;
// // // // }

// // // // export interface Bill {
// // // //   _id: string;
// // // //   displayId: string;
// // // //   customerId: Customer | string;
// // // //   biltiNumber: string;
// // // //   driverName: string;
// // // //   driverPhone: string;
// // // //   date: string;
// // // //   items: BillItem[];
// // // //   /** Named person groups; absent/empty on bills saved before groups existed. */
// // // //   groups?: BillGroup[];
// // // //   subtotal: number;
// // // //   discount: number;
// // // //   deliveryCharges: number;
// // // //   rentCharges: number;
// // // //   extraCharges: number;
// // // //   previousArrears: number;
// // // //   advanceUsed: number;
// // // //   grandTotal: number;
// // // //   receivedAmount: number;
// // // //   remainingBalance: number;
// // // //   paymentMethod: string;
// // // //   remarks: string;
// // // //   absorbedIntoBillId?: string | null;
// // // //   createdAt: string;
// // // // }

// // // // export interface Payment {
// // // //   _id: string;
// // // //   displayId: string;
// // // //   customerId: Customer | string;
// // // //   billId: Bill | string;
// // // //   receivedAmount: number;
// // // //   paymentDate: string;
// // // //   method: string;
// // // //   remarks: string;
// // // // }

// // // // export interface Advance {
// // // //   _id: string;
// // // //   displayId: string;
// // // //   customerId: Customer | string;
// // // //   amount: number;
// // // //   remainingAdvance: number;
// // // //   date: string;
// // // // }

// // // // export interface Arrears {
// // // //   _id: string;
// // // //   displayId: string;
// // // //   customerId: Customer | string;
// // // //   amount: number;
// // // //   remainingArrears: number;
// // // //   date: string;
// // // //   remarks: string;
// // // // }

// // // // export interface AppNotification {
// // // //   _id: string;
// // // //   message: string;
// // // //   type: string;
// // // //   read: boolean;
// // // //   createdAt: string;
// // // // }

// // // // export interface InvoiceImage {
// // // //   _id: string;
// // // //   billId: string;
// // // //   customerId: string;
// // // //   fileName: string;
// // // //   storedFileName: string;
// // // //   relativePath: string;
// // // //   contentType: string;
// // // //   sizeBytes: number;
// // // //   url: string;
// // // //   createdAt: string;
// // // // }

// // // // export interface DashboardSummary {
// // // //   totalCustomers: number;
// // // //   totalProducts: number;
// // // //   totalBills: number;
// // // //   totalSales: number;
// // // //   totalOutstanding: number;
// // // //   todaySales: number;
// // // //   monthlySales: number;
// // // //   recentBills: Bill[];
// // // //   recentCustomers: Customer[];
// // // // }

// // // // export type LedgerEntryKind = 'payment' | 'advance_deposit' | 'advance_applied' | 'arrears_adjustment';

// // // // export interface LedgerEntry {
// // // //   id: string;
// // // //   kind: LedgerEntryKind;
// // // //   date: string;
// // // //   billId: string | null;
// // // //   billRef: string | null;
// // // //   paymentAmount: number;
// // // //   advanceAmount: number;
// // // //   adjustmentAmount: number;
// // // //   method: string;
// // // //   remarks: string;
// // // //   remainingBalance: number | null;
// // // // }

// // // // export interface CustomerPaymentHistory {
// // // //   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
// // // //   range: { startDate: string | null; endDate: string | null };
// // // //   summary: {
// // // //     payments: number;
// // // //     advancesDeposited: number;
// // // //     advancesApplied: number;
// // // //     adjustments: number;
// // // //     currentOutstanding: number;
// // // //     currentAdvanceBalance: number;
// // // //   };
// // // //   entries: LedgerEntry[];
// // // // }

// // // export interface ApiResponse<T> {
// // //   success: boolean;
// // //   message: string;
// // //   data: T;
// // //   errors?: any;
// // // }

// // // export interface Admin {
// // //   id: string;
// // //   email: string;
// // // }

// // // export interface Customer {
// // //   _id: string;
// // //   displayId: string;
// // //   fullName: string;
// // //   city: string;
// // //   phone: string;
// // //   createdAt: string;
// // //   outstanding?: number;
// // // }

// // // export interface Product {
// // //   _id: string;
// // //   customerId: string;
// // //   countNumber: string;
// // //   type: string;
// // //   description: string;
// // //   qtyPerPacket: string;
// // //   rate: number;
// // //   createdAt: string;
// // // }

// // // export interface BillItem {
// // //   productId: string;
// // //   productName: string;
// // //   qtyPerPacket: string;
// // //   type: string;
// // //   unitPrice: number;
// // //   packets: number;
// // //   /** packets x qty-per-packet, stored with the bill. Absent on bills saved before this existed. */
// // //   totalQty?: number;
// // //   total: number;
// // //   /** Id of the named person group this line belongs to ('' / absent = no group). */
// // //   groupId?: string;
// // // }

// // // /** A named person that a set of bill lines is grouped under. */
// // // export interface BillGroup {
// // //   groupId: string;
// // //   personName: string;
// // // }

// // // export interface Bill {
// // //   _id: string;
// // //   displayId: string;
// // //   customerId: Customer | string;
// // //   biltiNumber: string;
// // //   driverName: string;
// // //   driverPhone: string;
// // //   date: string;
// // //   items: BillItem[];
// // //   /** Named person groups; absent/empty on bills saved before groups existed. */
// // //   groups?: BillGroup[];
// // //   subtotal: number;
// // //   discount: number;
// // //   deliveryCharges: number;
// // //   rentCharges: number;
// // //   extraCharges: number;
// // //   previousArrears: number;
// // //   advanceUsed: number;
// // //   advanceCredit?: number;
// // //   grandTotal: number;
// // //   receivedAmount: number;
// // //   remainingBalance: number;
// // //   paymentMethod: string;
// // //   remarks: string;
// // //   absorbedIntoBillId?: string | null;
// // //   createdAt: string;
// // // }

// // // export interface Payment {
// // //   _id: string;
// // //   displayId: string;
// // //   customerId: Customer | string;
// // //   billId: Bill | string;
// // //   receivedAmount: number;
// // //   paymentDate: string;
// // //   method: string;
// // //   remarks: string;
// // // }

// // // export interface Advance {
// // //   _id: string;
// // //   displayId: string;
// // //   customerId: Customer | string;
// // //   amount: number;
// // //   remainingAdvance: number;
// // //   date: string;
// // // }

// // // export interface Arrears {
// // //   _id: string;
// // //   displayId: string;
// // //   customerId: Customer | string;
// // //   amount: number;
// // //   remainingArrears: number;
// // //   date: string;
// // //   remarks: string;
// // // }

// // // export interface AppNotification {
// // //   _id: string;
// // //   message: string;
// // //   type: string;
// // //   read: boolean;
// // //   createdAt: string;
// // // }

// // // export interface InvoiceImage {
// // //   _id: string;
// // //   billId: string;
// // //   customerId: string;
// // //   fileName: string;
// // //   storedFileName: string;
// // //   relativePath: string;
// // //   contentType: string;
// // //   sizeBytes: number;
// // //   url: string;
// // //   createdAt: string;
// // // }

// // // export interface DashboardSummary {
// // //   totalCustomers: number;
// // //   totalProducts: number;
// // //   totalBills: number;
// // //   totalSales: number;
// // //   totalOutstanding: number;
// // //   todaySales: number;
// // //   monthlySales: number;
// // //   recentBills: Bill[];
// // //   recentCustomers: Customer[];
// // // }

// // // export type LedgerEntryKind =
// // //   | 'payment'
// // //   | 'advance_deposit'
// // //   | 'advance_applied'
// // //   | 'arrears_adjustment';

// // // export interface LedgerEntry {
// // //   id: string;
// // //   kind: LedgerEntryKind;
// // //   date: string;
// // //   billId: string | null;
// // //   billRef: string | null;
// // //   paymentAmount: number;
// // //   advanceAmount: number;
// // //   adjustmentAmount: number;
// // //   method: string;
// // //   remarks: string;
// // //   remainingBalance: number | null;
// // // }

// // // export interface CustomerPaymentHistory {
// // //   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
// // //   range: { startDate: string | null; endDate: string | null };
// // //   summary: {
// // //     payments: number;
// // //     advancesDeposited: number;
// // //     advancesApplied: number;
// // //     adjustments: number;
// // //     currentOutstanding: number;
// // //     currentAdvanceBalance: number;
// // //   };
// // //   entries: LedgerEntry[];
// // // }

// // // export interface MonthlyFigures {
// // //   openingBalance: number;
// // //   purchases: number;
// // //   arrearsAdded: number;
// // //   paymentsReceived: number;
// // //   remainingBalance: number;
// // //   billCount: number;
// // //   paymentCount: number;
// // // }

// // // export interface MonthlyRecordRow {
// // //   recordId: string;
// // //   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
// // //   figures: MonthlyFigures;
// // // }

// // // export interface MonthlyTotals {
// // //   customers: number;
// // //   openingBalance: number;
// // //   purchases: number;
// // //   arrearsAdded: number;
// // //   paymentsReceived: number;
// // //   remainingBalance: number;
// // // }

// // // export interface MonthlyRecordList {
// // //   month: string;
// // //   rows: MonthlyRecordRow[];
// // //   totals: MonthlyTotals;
// // // }

// // // export interface MonthlyRecordDetail {
// // //   recordId: string;
// // //   month: string;
// // //   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
// // //   summary: MonthlyFigures;
// // //   purchases: {
// // //     billId: string;
// // //     displayId: string;
// // //     biltiNumber: string;
// // //     date: string;
// // //     billAmount: number;
// // //     billTotal: number;
// // //   }[];
// // //   payments: {
// // //     id: string;
// // //     kind: 'payment' | 'advance_deposit';
// // //     date: string;
// // //     billRef: string | null;
// // //     method: string;
// // //     amount: number;
// // //     remarks: string;
// // //   }[];
// // //   arrears: {
// // //     id: string;
// // //     date: string;
// // //     amount: number;
// // //     remarks: string;
// // //   }[];
// // // }

// // // export interface BillDeleteResult {
// // //   deletedBillId: string;
// // //   displayId: string;
// // //   paymentsRemoved: number;
// // //   imagesRemoved: number;
// // //   advanceRefunded: number;
// // //   laterBillsAdjusted: number;
// // //   earlierBillsReopened: number;
// // //   manualArrearsRestored: number;
// // // }

// // export interface ApiResponse<T> {
// //   success: boolean;
// //   message: string;
// //   data: T;
// //   errors?: any;
// // }

// // export interface Admin {
// //   id: string;
// //   email: string;
// // }

// // export interface Customer {
// //   _id: string;
// //   displayId: string;
// //   fullName: string;
// //   city: string;
// //   phone: string;
// //   createdAt: string;
// //   outstanding?: number;
// // }

// // export interface Product {
// //   _id: string;
// //   customerId: string;
// //   countNumber: string;
// //   type: string;
// //   description: string;
// //   qtyPerPacket: string;
// //   rate: number;
// //   createdAt: string;
// // }

// // export interface BillItem {
// //   productId: string;
// //   productName: string;
// //   qtyPerPacket: string;
// //   type: string;
// //   unitPrice: number;
// //   packets: number;
// //   /** packets x qty-per-packet, stored with the bill. Absent on bills saved before this existed. */
// //   totalQty?: number;
// //   total: number;
// //   /** Id of the named person group this line belongs to ('' / absent = no group). */
// //   groupId?: string;
// // }

// // /** A named person that a set of bill lines is grouped under. */
// // export interface BillGroup {
// //   groupId: string;
// //   personName: string;
// // }

// // export interface Bill {
// //   _id: string;
// //   displayId: string;
// //   customerId: Customer | string;
// //   biltiNumber: string;
// //   driverName: string;
// //   driverPhone: string;
// //   date: string;
// //   items: BillItem[];
// //   /** Named person groups; absent/empty on bills saved before groups existed. */
// //   groups?: BillGroup[];
// //   subtotal: number;
// //   discount: number;
// //   deliveryCharges: number;
// //   rentCharges: number;
// //   extraCharges: number;
// //   previousArrears: number;
// //   advanceUsed: number;
// //   advanceCredit?: number;
// //   grandTotal: number;
// //   receivedAmount: number;
// //   remainingBalance: number;
// //   paymentMethod: string;
// //   remarks: string;
// //   absorbedIntoBillId?: string | null;
// //   createdAt: string;
// // }

// // export interface Payment {
// //   _id: string;
// //   displayId: string;
// //   customerId: Customer | string;
// //   billId: Bill | string;
// //   receivedAmount: number;
// //   paymentDate: string;
// //   method: string;
// //   remarks: string;
// // }

// // export interface Advance {
// //   _id: string;
// //   displayId: string;
// //   customerId: Customer | string;
// //   amount: number;
// //   remainingAdvance: number;
// //   date: string;
// // }

// // export interface Arrears {
// //   _id: string;
// //   displayId: string;
// //   customerId: Customer | string;
// //   amount: number;
// //   remainingArrears: number;
// //   date: string;
// //   remarks: string;
// // }

// // export interface AppNotification {
// //   _id: string;
// //   message: string;
// //   type: string;
// //   read: boolean;
// //   createdAt: string;
// // }

// // export interface InvoiceImage {
// //   _id: string;
// //   billId: string;
// //   customerId: string;
// //   fileName: string;
// //   storedFileName: string;
// //   relativePath: string;
// //   contentType: string;
// //   sizeBytes: number;
// //   url: string;
// //   createdAt: string;
// // }

// // export interface DashboardSummary {
// //   totalCustomers: number;
// //   totalProducts: number;
// //   totalBills: number;
// //   totalSales: number;
// //   totalOutstanding: number;
// //   todaySales: number;
// //   monthlySales: number;
// //   recentBills: Bill[];
// //   recentCustomers: Customer[];
// // }

// // export type LedgerEntryKind =
// //   | 'payment'
// //   | 'advance_deposit'
// //   | 'advance_applied'
// //   | 'arrears_adjustment';

// // export interface LedgerEntry {
// //   id: string;
// //   kind: LedgerEntryKind;
// //   date: string;
// //   billId: string | null;
// //   billRef: string | null;
// //   paymentAmount: number;
// //   advanceAmount: number;
// //   adjustmentAmount: number;
// //   method: string;
// //   remarks: string;
// //   remainingBalance: number | null;
// // }

// // export interface CustomerPaymentHistory {
// //   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
// //   range: { startDate: string | null; endDate: string | null };
// //   summary: {
// //     payments: number;
// //     advancesDeposited: number;
// //     advancesApplied: number;
// //     adjustments: number;
// //     currentOutstanding: number;
// //     currentAdvanceBalance: number;
// //   };
// //   entries: LedgerEntry[];
// // }

// // export interface MonthlyFigures {
// //   openingBalance: number;
// //   purchases: number;
// //   arrearsAdded: number;
// //   paymentsReceived: number;
// //   remainingBalance: number;
// //   billCount: number;
// //   paymentCount: number;
// // }

// // export interface MonthlyRecordRow {
// //   recordId: string;
// //   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
// //   figures: MonthlyFigures;
// // }

// // export interface MonthlyTotals {
// //   customers: number;
// //   openingBalance: number;
// //   purchases: number;
// //   arrearsAdded: number;
// //   paymentsReceived: number;
// //   remainingBalance: number;
// // }

// // export interface MonthlyRecordList {
// //   month: string;
// //   rows: MonthlyRecordRow[];
// //   totals: MonthlyTotals;
// // }

// // export interface MonthlyRecordDetail {
// //   recordId: string;
// //   month: string;
// //   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
// //   summary: MonthlyFigures;
// //   purchases: {
// //     billId: string;
// //     displayId: string;
// //     biltiNumber: string;
// //     date: string;
// //     billAmount: number;
// //     billTotal: number;
// //   }[];
// //   payments: {
// //     id: string;
// //     kind: 'payment' | 'advance_deposit';
// //     date: string;
// //     billRef: string | null;
// //     method: string;
// //     amount: number;
// //     remarks: string;
// //   }[];
// //   arrears: {
// //     id: string;
// //     date: string;
// //     amount: number;
// //     remarks: string;
// //   }[];
// // }

// // export interface BillDeleteResult {
// //   deletedBillId: string;
// //   displayId: string;
// //   paymentsRemoved: number;
// //   imagesRemoved: number;
// //   advanceRefunded: number;
// //   laterBillsAdjusted: number;
// //   earlierBillsReopened: number;
// //   manualArrearsRestored: number;
// // }

// // /** One line of merchandise on a bill, as stored in the database. */
// // export interface DailyItem {
// //   productName: string;
// //   type: string;
// //   qtyPerPacket: string;
// //   packets: number;
// //   totalQty: number;
// //   unitPrice: number;
// //   total: number;
// // }

// // export interface DailyHistoryDay {
// //   /** YYYY-MM-DD */
// //   date: string;
// //   day: number;
// //   weekday: string;
// //   isFuture: boolean;
// //   isToday: boolean;
// //   openingBalance: number;
// //   purchases: {
// //     billId: string;
// //     displayId: string;
// //     biltiNumber: string;
// //     amount: number;
// //     billTotal: number;
// //     items: DailyItem[];
// //   }[];
// //   payments: {
// //     id: string;
// //     kind: 'payment' | 'advance_deposit';
// //     billRef: string | null;
// //     method: string;
// //     amount: number;
// //     remarks: string;
// //   }[];
// //   arrears: { id: string; amount: number; remarks: string }[];
// //   purchaseTotal: number;
// //   paymentTotal: number;
// //   arrearsTotal: number;
// //   closingBalance: number;
// //   hasActivity: boolean;
// // }

// // export interface DailyHistory {
// //   month: string;
// //   daysInMonth: number;
// //   customer: {
// //     _id: string;
// //     displayId: string;
// //     fullName: string;
// //     city: string;
// //     phone: string;
// //   };
// //   summary: {
// //     openingBalance: number;
// //     purchases: number;
// //     arrearsAdded: number;
// //     paymentsReceived: number;
// //     remainingBalance: number;
// //     billCount: number;
// //     paymentCount: number;
// //   };
// //   days: DailyHistoryDay[];
// // }

// // /** One row of the Reports "Product Sales" tab. */
// // export interface ProductSaleRow {
// //   productId: string | null;
// //   name: string;
// //   type: string;
// //   qtyPerPacket: string;
// //   packets: number;
// //   totalQty: number;
// //   total: number;
// //   billCount: number;
// // }
// // export interface ApiResponse<T> {
// //   success: boolean;
// //   message: string;
// //   data: T;
// //   errors?: any;
// // }

// // export interface Admin {
// //   id: string;
// //   email: string;
// // }

// // export interface Customer {
// //   _id: string;
// //   displayId: string;
// //   fullName: string;
// //   city: string;
// //   phone: string;
// //   createdAt: string;
// //   outstanding?: number;
// // }

// // export interface Product {
// //   _id: string;
// //   customerId: string;
// //   countNumber: string;
// //   type: string;
// //   description: string;
// //   qtyPerPacket: string;
// //   rate: number;
// //   createdAt: string;
// // }

// // export interface BillItem {
// //   productId: string;
// //   productName: string;
// //   qtyPerPacket: string;
// //   type: string;
// //   unitPrice: number;
// //   packets: number;
// //   /** packets x qty-per-packet, stored with the bill. Absent on bills saved before this existed. */
// //   totalQty?: number;
// //   total: number;
// //   /** Id of the named person group this line belongs to ('' / absent = no group). */
// //   groupId?: string;
// // }

// // /** A named person that a set of bill lines is grouped under. */
// // export interface BillGroup {
// //   groupId: string;
// //   personName: string;
// // }

// // export interface Bill {
// //   _id: string;
// //   displayId: string;
// //   customerId: Customer | string;
// //   biltiNumber: string;
// //   driverName: string;
// //   driverPhone: string;
// //   date: string;
// //   items: BillItem[];
// //   /** Named person groups; absent/empty on bills saved before groups existed. */
// //   groups?: BillGroup[];
// //   subtotal: number;
// //   discount: number;
// //   deliveryCharges: number;
// //   rentCharges: number;
// //   extraCharges: number;
// //   previousArrears: number;
// //   advanceUsed: number;
// //   grandTotal: number;
// //   receivedAmount: number;
// //   remainingBalance: number;
// //   paymentMethod: string;
// //   remarks: string;
// //   absorbedIntoBillId?: string | null;
// //   createdAt: string;
// // }

// // export interface Payment {
// //   _id: string;
// //   displayId: string;
// //   customerId: Customer | string;
// //   billId: Bill | string;
// //   receivedAmount: number;
// //   paymentDate: string;
// //   method: string;
// //   remarks: string;
// // }

// // export interface Advance {
// //   _id: string;
// //   displayId: string;
// //   customerId: Customer | string;
// //   amount: number;
// //   remainingAdvance: number;
// //   date: string;
// // }

// // export interface Arrears {
// //   _id: string;
// //   displayId: string;
// //   customerId: Customer | string;
// //   amount: number;
// //   remainingArrears: number;
// //   date: string;
// //   remarks: string;
// // }

// // export interface AppNotification {
// //   _id: string;
// //   message: string;
// //   type: string;
// //   read: boolean;
// //   createdAt: string;
// // }

// // export interface InvoiceImage {
// //   _id: string;
// //   billId: string;
// //   customerId: string;
// //   fileName: string;
// //   storedFileName: string;
// //   relativePath: string;
// //   contentType: string;
// //   sizeBytes: number;
// //   url: string;
// //   createdAt: string;
// // }

// // export interface DashboardSummary {
// //   totalCustomers: number;
// //   totalProducts: number;
// //   totalBills: number;
// //   totalSales: number;
// //   totalOutstanding: number;
// //   todaySales: number;
// //   monthlySales: number;
// //   recentBills: Bill[];
// //   recentCustomers: Customer[];
// // }

// // export type LedgerEntryKind = 'payment' | 'advance_deposit' | 'advance_applied' | 'arrears_adjustment';

// // export interface LedgerEntry {
// //   id: string;
// //   kind: LedgerEntryKind;
// //   date: string;
// //   billId: string | null;
// //   billRef: string | null;
// //   paymentAmount: number;
// //   advanceAmount: number;
// //   adjustmentAmount: number;
// //   method: string;
// //   remarks: string;
// //   remainingBalance: number | null;
// // }

// // export interface CustomerPaymentHistory {
// //   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
// //   range: { startDate: string | null; endDate: string | null };
// //   summary: {
// //     payments: number;
// //     advancesDeposited: number;
// //     advancesApplied: number;
// //     adjustments: number;
// //     currentOutstanding: number;
// //     currentAdvanceBalance: number;
// //   };
// //   entries: LedgerEntry[];
// // }

// export interface ApiResponse<T> {
//   success: boolean;
//   message: string;
//   data: T;
//   errors?: any;
// }

// export interface Admin {
//   id: string;
//   email: string;
// }

// export interface Customer {
//   _id: string;
//   displayId: string;
//   fullName: string;
//   city: string;
//   phone: string;
//   createdAt: string;
//   outstanding?: number;
// }

// export interface Product {
//   _id: string;
//   customerId: string;
//   countNumber: string;
//   type: string;
//   description: string;
//   qtyPerPacket: string;
//   rate: number;
//   createdAt: string;
// }

// export interface BillItem {
//   productId: string;
//   productName: string;
//   qtyPerPacket: string;
//   type: string;
//   unitPrice: number;
//   packets: number;
//   /** packets x qty-per-packet, stored with the bill. Absent on bills saved before this existed. */
//   totalQty?: number;
//   total: number;
//   /** Id of the named person group this line belongs to ('' / absent = no group). */
//   groupId?: string;
// }

// /** A named person that a set of bill lines is grouped under. */
// export interface BillGroup {
//   groupId: string;
//   personName: string;
// }

// export interface Bill {
//   _id: string;
//   /** Sales report only: the bill's own sale (subtotal - discount + charges), without carried-over arrears / advance. */
//   saleAmount?: number;
//   displayId: string;
//   customerId: Customer | string;
//   biltiNumber: string;
//   driverName: string;
//   driverPhone: string;
//   date: string;
//   items: BillItem[];
//   /** Named person groups; absent/empty on bills saved before groups existed. */
//   groups?: BillGroup[];
//   subtotal: number;
//   discount: number;
//   deliveryCharges: number;
//   rentCharges: number;
//   extraCharges: number;
//   previousArrears: number;
//   advanceUsed: number;
//   advanceCredit?: number;
//   grandTotal: number;
//   receivedAmount: number;
//   remainingBalance: number;
//   paymentMethod: string;
//   remarks: string;
//   absorbedIntoBillId?: string | null;
//   createdAt: string;
// }

// export interface Payment {
//   _id: string;
//   displayId: string;
//   customerId: Customer | string;
//   billId: Bill | string;
//   receivedAmount: number;
//   paymentDate: string;
//   method: string;
//   remarks: string;
// }

// export interface Advance {
//   _id: string;
//   displayId: string;
//   customerId: Customer | string;
//   amount: number;
//   remainingAdvance: number;
//   date: string;
// }

// export interface Arrears {
//   _id: string;
//   displayId: string;
//   customerId: Customer | string;
//   amount: number;
//   remainingArrears: number;
//   date: string;
//   remarks: string;
// }

// export interface AppNotification {
//   _id: string;
//   message: string;
//   type: string;
//   read: boolean;
//   createdAt: string;
// }

// export interface InvoiceImage {
//   _id: string;
//   billId: string;
//   customerId: string;
//   fileName: string;
//   storedFileName: string;
//   relativePath: string;
//   contentType: string;
//   sizeBytes: number;
//   url: string;
//   createdAt: string;
// }

// export interface DashboardSummary {
//   totalCustomers: number;
//   totalProducts: number;
//   totalBills: number;
//   totalSales: number;
//   totalOutstanding: number;
//   todaySales: number;
//   monthlySales: number;
//   recentBills: Bill[];
//   recentCustomers: Customer[];
// }

// export type LedgerEntryKind =
//   | 'payment'
//   | 'advance_deposit'
//   | 'advance_applied'
//   | 'arrears_adjustment';

// export interface LedgerEntry {
//   id: string;
//   kind: LedgerEntryKind;
//   date: string;
//   billId: string | null;
//   billRef: string | null;
//   paymentAmount: number;
//   advanceAmount: number;
//   adjustmentAmount: number;
//   method: string;
//   remarks: string;
//   remainingBalance: number | null;
// }

// export interface CustomerPaymentHistory {
//   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
//   range: { startDate: string | null; endDate: string | null };
//   summary: {
//     payments: number;
//     advancesDeposited: number;
//     advancesApplied: number;
//     adjustments: number;
//     currentOutstanding: number;
//     currentAdvanceBalance: number;
//   };
//   entries: LedgerEntry[];
// }

// export interface MonthlyFigures {
//   openingBalance: number;
//   purchases: number;
//   arrearsAdded: number;
//   paymentsReceived: number;
//   remainingBalance: number;
//   billCount: number;
//   paymentCount: number;
//   /** still owed at month end (never negative) */
//   arrears: number;
//   /** held in advance at month end: unused deposits + overpayment credit */
//   advance: number;
//   /** unused advance deposits at month end (part of `advance`) */
//   advanceDeposits: number;
//   /** unused advance deposits on the 1st of the month */
//   advanceOpening: number;
// }

// export interface MonthlyRecordRow {
//   recordId: string;
//   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
//   figures: MonthlyFigures;
// }

// export interface MonthlyTotals {
//   customers: number;
//   openingBalance: number;
//   purchases: number;
//   arrearsAdded: number;
//   paymentsReceived: number;
//   remainingBalance: number;
//   arrears: number;
//   advance: number;
// }

// export interface MonthlyRecordList {
//   month: string;
//   rows: MonthlyRecordRow[];
//   totals: MonthlyTotals;
// }

// export interface MonthlyRecordDetail {
//   recordId: string;
//   month: string;
//   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
//   summary: MonthlyFigures;
//   purchases: {
//     billId: string;
//     displayId: string;
//     biltiNumber: string;
//     date: string;
//     billAmount: number;
//     billTotal: number;
//   }[];
//   payments: {
//     id: string;
//     kind: 'payment' | 'advance_deposit';
//     date: string;
//     billRef: string | null;
//     method: string;
//     amount: number;
//     remarks: string;
//   }[];
//   arrears: {
//     id: string;
//     date: string;
//     amount: number;
//     remarks: string;
//   }[];
// }

// export interface BillDeleteResult {
//   deletedBillId: string;
//   displayId: string;
//   paymentsRemoved: number;
//   imagesRemoved: number;
//   advanceRefunded: number;
//   laterBillsAdjusted: number;
//   earlierBillsReopened: number;
//   manualArrearsRestored: number;
// }

// /** One line of merchandise on a bill, as stored in the database. */
// export interface DailyItem {
//   productName: string;
//   type: string;
//   qtyPerPacket: string;
//   packets: number;
//   totalQty: number;
//   unitPrice: number;
//   total: number;
// }

// export interface DailyHistoryDay {
//   /** YYYY-MM-DD */
//   date: string;
//   day: number;
//   weekday: string;
//   isFuture: boolean;
//   isToday: boolean;
//   openingBalance: number;
//   purchases: {
//     billId: string;
//     displayId: string;
//     biltiNumber: string;
//     amount: number;
//     advanceUsed: number;
//     billTotal: number;
//     items: DailyItem[];
//   }[];
//   payments: {
//     id: string;
//     kind: 'payment' | 'advance_deposit';
//     billRef: string | null;
//     method: string;
//     amount: number;
//     remarks: string;
//   }[];
//   arrears: { id: string; amount: number; remarks: string }[];
//   purchaseTotal: number;
//   paymentTotal: number;
//   arrearsTotal: number;
//   advanceUsedTotal: number;
//   advanceDepositTotal: number;
//   closingBalance: number;
//   /** what the customer owes at the end of this day */
//   closingArrears: number;
//   /** what the customer holds in advance at the end of this day */
//   closingAdvance: number;
//   hasActivity: boolean;
// }

// export interface DailyHistory {
//   month: string;
//   daysInMonth: number;
//   customer: {
//     _id: string;
//     displayId: string;
//     fullName: string;
//     city: string;
//     phone: string;
//   };
//   summary: {
//     openingBalance: number;
//     purchases: number;
//     arrearsAdded: number;
//     paymentsReceived: number;
//     remainingBalance: number;
//     billCount: number;
//     paymentCount: number;
//     arrears: number;
//     advance: number;
//     advanceDeposits: number;
//     advanceOpening: number;
//   };
//   days: DailyHistoryDay[];
// }

// /** One row of the Reports "Product Sales" tab. */
// export interface ProductSaleRow {
//   productId: string | null;
//   name: string;
//   type: string;
//   qtyPerPacket: string;
//   packets: number;
//   totalQty: number;
//   total: number;
//   billCount: number;
// }
// export interface ApiResponse<T> {
//   success: boolean;
//   message: string;
//   data: T;
//   errors?: any;
// }

// export interface Admin {
//   id: string;
//   email: string;
// }

// export interface Customer {
//   _id: string;
//   displayId: string;
//   fullName: string;
//   city: string;
//   phone: string;
//   createdAt: string;
//   outstanding?: number;
// }

// export interface Product {
//   _id: string;
//   customerId: string;
//   countNumber: string;
//   type: string;
//   description: string;
//   qtyPerPacket: string;
//   rate: number;
//   createdAt: string;
// }

// export interface BillItem {
//   productId: string;
//   productName: string;
//   qtyPerPacket: string;
//   type: string;
//   unitPrice: number;
//   packets: number;
//   /** packets x qty-per-packet, stored with the bill. Absent on bills saved before this existed. */
//   totalQty?: number;
//   total: number;
//   /** Id of the named person group this line belongs to ('' / absent = no group). */
//   groupId?: string;
// }

// /** A named person that a set of bill lines is grouped under. */
// export interface BillGroup {
//   groupId: string;
//   personName: string;
// }

// export interface Bill {
//   _id: string;
//   displayId: string;
//   customerId: Customer | string;
//   biltiNumber: string;
//   driverName: string;
//   driverPhone: string;
//   date: string;
//   items: BillItem[];
//   /** Named person groups; absent/empty on bills saved before groups existed. */
//   groups?: BillGroup[];
//   subtotal: number;
//   discount: number;
//   deliveryCharges: number;
//   rentCharges: number;
//   extraCharges: number;
//   previousArrears: number;
//   advanceUsed: number;
//   grandTotal: number;
//   receivedAmount: number;
//   remainingBalance: number;
//   paymentMethod: string;
//   remarks: string;
//   absorbedIntoBillId?: string | null;
//   createdAt: string;
// }

// export interface Payment {
//   _id: string;
//   displayId: string;
//   customerId: Customer | string;
//   billId: Bill | string;
//   receivedAmount: number;
//   paymentDate: string;
//   method: string;
//   remarks: string;
// }

// export interface Advance {
//   _id: string;
//   displayId: string;
//   customerId: Customer | string;
//   amount: number;
//   remainingAdvance: number;
//   date: string;
// }

// export interface Arrears {
//   _id: string;
//   displayId: string;
//   customerId: Customer | string;
//   amount: number;
//   remainingArrears: number;
//   date: string;
//   remarks: string;
// }

// export interface AppNotification {
//   _id: string;
//   message: string;
//   type: string;
//   read: boolean;
//   createdAt: string;
// }

// export interface InvoiceImage {
//   _id: string;
//   billId: string;
//   customerId: string;
//   fileName: string;
//   storedFileName: string;
//   relativePath: string;
//   contentType: string;
//   sizeBytes: number;
//   url: string;
//   createdAt: string;
// }

// export interface DashboardSummary {
//   totalCustomers: number;
//   totalProducts: number;
//   totalBills: number;
//   totalSales: number;
//   totalOutstanding: number;
//   todaySales: number;
//   monthlySales: number;
//   recentBills: Bill[];
//   recentCustomers: Customer[];
// }

// export type LedgerEntryKind = 'payment' | 'advance_deposit' | 'advance_applied' | 'arrears_adjustment';

// export interface LedgerEntry {
//   id: string;
//   kind: LedgerEntryKind;
//   date: string;
//   billId: string | null;
//   billRef: string | null;
//   paymentAmount: number;
//   advanceAmount: number;
//   adjustmentAmount: number;
//   method: string;
//   remarks: string;
//   remainingBalance: number | null;
// }

// export interface CustomerPaymentHistory {
//   customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
//   range: { startDate: string | null; endDate: string | null };
//   summary: {
//     payments: number;
//     advancesDeposited: number;
//     advancesApplied: number;
//     adjustments: number;
//     currentOutstanding: number;
//     currentAdvanceBalance: number;
//   };
//   entries: LedgerEntry[];
// }

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: any;
}

export interface Admin {
  id: string;
  email: string;
}

export interface Customer {
  _id: string;
  displayId: string;
  fullName: string;
  city: string;
  phone: string;
  createdAt: string;
  outstanding?: number;
}

export interface Product {
  _id: string;
  customerId: string;
  countNumber: string;
  type: string;
  description: string;
  qtyPerPacket: string;
  rate: number;
  createdAt: string;
}

export interface BillItem {
  productId: string;
  productName: string;
  qtyPerPacket: string;
  type: string;
  unitPrice: number;
  packets: number;
  /** packets x qty-per-packet, stored with the bill. Absent on bills saved before this existed. */
  totalQty?: number;
  total: number;
  /** Id of the named person group this line belongs to ('' / absent = no group). */
  groupId?: string;
}

/** A named person that a set of bill lines is grouped under. */
export interface BillGroup {
  groupId: string;
  personName: string;
}

export interface Bill {
  _id: string;
  /** Sales report only: the bill's own sale (subtotal - discount + charges), without carried-over arrears / advance. */
  saleAmount?: number;
  displayId: string;
  customerId: Customer | string;
  biltiNumber: string;
  driverName: string;
  driverPhone: string;
  date: string;
  items: BillItem[];
  /** Named person groups; absent/empty on bills saved before groups existed. */
  groups?: BillGroup[];
  subtotal: number;
  discount: number;
  deliveryCharges: number;
  rentCharges: number;
  extraCharges: number;
  previousArrears: number;
  advanceUsed: number;
  advanceCredit?: number;
  grandTotal: number;
  receivedAmount: number;
  remainingBalance: number;
  paymentMethod: string;
  remarks: string;
  absorbedIntoBillId?: string | null;
  createdAt: string;
}

export interface Payment {
  _id: string;
  displayId: string;
  customerId: Customer | string;
  billId: Bill | string;
  receivedAmount: number;
  paymentDate: string;
  method: string;
  remarks: string;
}

export interface Advance {
  _id: string;
  displayId: string;
  customerId: Customer | string;
  amount: number;
  remainingAdvance: number;
  date: string;
}

export interface Arrears {
  _id: string;
  displayId: string;
  customerId: Customer | string;
  amount: number;
  remainingArrears: number;
  date: string;
  remarks: string;
}

export interface AppNotification {
  _id: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
}

export interface InvoiceImage {
  _id: string;
  billId: string;
  customerId: string;
  fileName: string;
  storedFileName: string;
  relativePath: string;
  contentType: string;
  sizeBytes: number;
  url: string;
  createdAt: string;
}

export interface DashboardSummary {
  totalCustomers: number;
  totalProducts: number;
  totalBills: number;
  totalSales: number;
  totalOutstanding: number;
  todaySales: number;
  monthlySales: number;
  recentBills: Bill[];
  recentCustomers: Customer[];
}

export type LedgerEntryKind =
  | 'payment'
  | 'advance_deposit'
  | 'advance_applied'
  | 'arrears_adjustment';

export interface LedgerEntry {
  id: string;
  kind: LedgerEntryKind;
  date: string;
  billId: string | null;
  billRef: string | null;
  paymentAmount: number;
  advanceAmount: number;
  adjustmentAmount: number;
  method: string;
  remarks: string;
  remainingBalance: number | null;
}

export interface CustomerPaymentHistory {
  customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
  range: { startDate: string | null; endDate: string | null };
  summary: {
    payments: number;
    advancesDeposited: number;
    advancesApplied: number;
    adjustments: number;
    currentOutstanding: number;
    currentAdvanceBalance: number;
  };
  entries: LedgerEntry[];
}

export interface MonthlyFigures {
  openingBalance: number;
  purchases: number;
  arrearsAdded: number;
  paymentsReceived: number;
  remainingBalance: number;
  billCount: number;
  paymentCount: number;
  /** still owed at month end (never negative) */
  arrears: number;
  /** held in advance at month end: unused deposits + overpayment credit */
  advance: number;
  /** unused advance deposits at month end (part of `advance`) */
  advanceDeposits: number;
  /** unused advance deposits on the 1st of the month */
  advanceOpening: number;
}

export interface MonthlyRecordRow {
  recordId: string;
  customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
  figures: MonthlyFigures;
}

export interface MonthlyTotals {
  customers: number;
  openingBalance: number;
  purchases: number;
  arrearsAdded: number;
  paymentsReceived: number;
  remainingBalance: number;
  arrears: number;
  advance: number;
}

export interface MonthlyRecordList {
  month: string;
  rows: MonthlyRecordRow[];
  totals: MonthlyTotals;
}

export interface MonthlyRecordDetail {
  recordId: string;
  month: string;
  customer: Pick<Customer, '_id' | 'displayId' | 'fullName' | 'city' | 'phone'>;
  summary: MonthlyFigures;
  purchases: {
    billId: string;
    displayId: string;
    biltiNumber: string;
    date: string;
    billAmount: number;
    billTotal: number;
  }[];
  payments: {
    id: string;
    kind: 'payment' | 'advance_deposit';
    date: string;
    billRef: string | null;
    method: string;
    amount: number;
    remarks: string;
  }[];
  arrears: {
    id: string;
    date: string;
    amount: number;
    remarks: string;
  }[];
}

export interface BillDeleteResult {
  deletedBillId: string;
  displayId: string;
  paymentsRemoved: number;
  imagesRemoved: number;
  advanceRefunded: number;
  laterBillsAdjusted: number;
  earlierBillsReopened: number;
  manualArrearsRestored: number;
}

/** One line of merchandise on a bill, as stored in the database. */
export interface DailyItem {
  productName: string;
  type: string;
  qtyPerPacket: string;
  packets: number;
  totalQty: number;
  unitPrice: number;
  total: number;
}

export interface DailyHistoryDay {
  /** YYYY-MM-DD */
  date: string;
  day: number;
  weekday: string;
  isFuture: boolean;
  isToday: boolean;
  openingBalance: number;
  purchases: {
    billId: string;
    displayId: string;
    biltiNumber: string;
    amount: number;
    advanceUsed: number;
    billTotal: number;
    /** the customer's earlier balance carried into this bill (negative = credit) */
    previousBalance: number;
    received: number;
    items: DailyItem[];
  }[];
  payments: {
    id: string;
    kind: 'payment' | 'advance_deposit';
    billRef: string | null;
    method: string;
    amount: number;
    remarks: string;
  }[];
  arrears: { id: string; amount: number; remarks: string }[];
  purchaseTotal: number;
  paymentTotal: number;
  arrearsTotal: number;
  advanceUsedTotal: number;
  advanceDepositTotal: number;
  closingBalance: number;
  /** what the customer owes at the end of this day */
  closingArrears: number;
  /** what the customer holds in advance at the end of this day */
  closingAdvance: number;
  hasActivity: boolean;
}

export interface DailyHistory {
  month: string;
  daysInMonth: number;
  customer: {
    _id: string;
    displayId: string;
    fullName: string;
    city: string;
    phone: string;
  };
  summary: {
    openingBalance: number;
    purchases: number;
    arrearsAdded: number;
    paymentsReceived: number;
    remainingBalance: number;
    billCount: number;
    paymentCount: number;
    arrears: number;
    advance: number;
    advanceDeposits: number;
    advanceOpening: number;
  };
  /** the customer's newest bill, for checking the report against Billing History */
  lastBill: {
    displayId: string;
    date: string;
    purchaseAmount: number;
    grandTotal: number;
    receivedAmount: number;
    remainingBalance: number;
  } | null;
  /** the live balances Create Bill uses */
  current: { arrears: number; advance: number };
  days: DailyHistoryDay[];
}

/** One row of the Reports "Product Sales" tab. */
export interface ProductSaleRow {
  productId: string | null;
  name: string;
  type: string;
  qtyPerPacket: string;
  packets: number;
  totalQty: number;
  total: number;
  billCount: number;
}
