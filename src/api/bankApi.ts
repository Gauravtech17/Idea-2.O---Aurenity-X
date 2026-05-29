import { AccountSummary, Transaction, LoanProduct, Branch, BankingNotification, ServiceRequest, TransferPayload } from '../types';
import { mockAccountSummary, mockTransactions, mockLoanProducts, mockBranches, mockNotifications } from '../mockData';

const STORAGE_KEY_PREFIX = 'union_bank_';

const getStoredData = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(STORAGE_KEY_PREFIX + key);
  return data ? JSON.parse(data) : defaultValue;
};

const setStoredData = <T>(key: string, data: T): void => {
  localStorage.setItem(STORAGE_KEY_PREFIX + key, JSON.stringify(data));
};

// State trackers
let accountSummaryState = getStoredData<AccountSummary>('account', mockAccountSummary);
let transactionsState = getStoredData<Transaction[]>('transactions', mockTransactions);
let notificationsState = getStoredData<BankingNotification[]>('notifications', mockNotifications);

// Helper for simulated delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const bankApi = {
  // GET /api/accounts/summary
  async getAccountSummary(): Promise<AccountSummary> {
    await delay(600);
    return { ...accountSummaryState };
  },

  // GET /api/transactions/recent
  async getTransactions(): Promise<Transaction[]> {
    await delay(700);
    return [...transactionsState];
  },

  // GET /api/loans/products
  async getLoanProducts(): Promise<LoanProduct[]> {
    await delay(500);
    return [...mockLoanProducts];
  },

  // GET /api/branches
  async getBranches(): Promise<Branch[]> {
    await delay(400);
    return [...mockBranches];
  },

  // GET /api/notifications
  async getNotifications(): Promise<BankingNotification[]> {
    await delay(300);
    return [...notificationsState];
  },

  // POST /api/service-request
  async submitServiceRequest(request: ServiceRequest): Promise<{ success: boolean; referenceNumber: string }> {
    await delay(800);
    const referenceNumber = 'SR' + Math.floor(10000000 + Math.random() * 90000000);
    return {
      success: true,
      referenceNumber,
    };
  },

  // POST /api/payments/transfer
  async executeTransfer(payload: TransferPayload): Promise<{ success: boolean; transaction?: Transaction; message?: string }> {
    await delay(1200);

    // Validate balance
    if (payload.amount <= 0) {
      return { success: false, message: 'Transfer amount must be greater than zero.' };
    }

    if (accountSummaryState.availableBalance < payload.amount) {
      return { success: false, message: 'Insufficient funds available in your account.' };
    }

    // Validate account and IFSC basics
    if (payload.beneficiaryAccount.length < 9 || payload.beneficiaryAccount.length > 18) {
      return { success: false, message: 'Invalid Beneficiary Account Number. Must be 9 to 18 digits.' };
    }

    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(payload.ifsc)) {
      return { success: false, message: 'Invalid IFSC format. Must be 11 characters, e.g. UBIN0530107.' };
    }

    // Process Debit
    const prevBalance = accountSummaryState.availableBalance;
    const newBalance = prevBalance - payload.amount;
    
    accountSummaryState = {
      ...accountSummaryState,
      availableBalance: parseFloat(newBalance.toFixed(2)),
      currentBalance: parseFloat((accountSummaryState.currentBalance - payload.amount).toFixed(2)),
      lastUpdated: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };

    setStoredData('account', accountSummaryState);

    // Add transaction
    const newTxn: Transaction = {
      id: 'TXN' + Math.floor(10000000 + Math.random() * 90000000),
      date: new Date().toISOString().split('T')[0],
      description: `IMPS/Outward/To ${payload.beneficiaryName.toUpperCase()}/${payload.beneficiaryAccount.substring(0, 4)}...`,
      type: 'debit',
      amount: payload.amount,
      status: 'completed',
    };

    transactionsState = [newTxn, ...transactionsState];
    setStoredData('transactions', transactionsState);

    // Add security notification about transfer
    const newNotif: BankingNotification = {
      id: 'NOTIF_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      title: 'Debit Alert: Funds Transferred',
      content: `An amount of ₹${payload.amount.toLocaleString('en-IN')} was debited from your account to ${payload.beneficiaryName} (A/C: ${payload.beneficiaryAccount.substring(0, 4)}...). If not done by you, report to customer care immediately.`,
      type: 'security',
      read: false,
    };
    notificationsState = [newNotif, ...notificationsState];
    setStoredData('notifications', notificationsState);

    return {
      success: true,
      transaction: newTxn,
    };
  },

  // Reset function to help testing/demos
  async resetState(): Promise<void> {
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'account');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'transactions');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'notifications');
    accountSummaryState = { ...mockAccountSummary };
    transactionsState = [...mockTransactions];
    notificationsState = [...mockNotifications];
  }
};
