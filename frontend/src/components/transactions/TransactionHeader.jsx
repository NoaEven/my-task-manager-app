import React from 'react';
import { Plus, FileDown } from 'lucide-react';
import { useBankTransactionContext } from '../../context/BankTransactionContext';
import PageHeader from '../ui/PageHeader';
import Button from '../ui/Button';

const TransactionHeader = () => {
    const {
        onBackToTasks, tabs, filteredTransactions, setShowAddForm, exportToPDF, exportTransactionsCSV,
    } = useBankTransactionContext();

    const noTab = tabs.length === 0 ? 'Create a tab first' : undefined;
    const nothingToExport = noTab || (filteredTransactions.length === 0 ? 'No transactions to export' : undefined);

    return (
        <PageHeader
            section="transactions"
            title="Bank Transactions"
            subtitle="Cards, cash & transfers"
            onBack={onBackToTasks}
            actions={<>
                <Button size="sm" variant="accent" icon={Plus} onClick={() => setShowAddForm(true)} disabledReason={noTab}>
                    Add Transaction
                </Button>
                <Button size="sm" variant="primary" icon={FileDown} onClick={exportTransactionsCSV} disabledReason={nothingToExport}>
                    Export CSV
                </Button>
                <Button size="sm" variant="danger" icon={FileDown} onClick={exportToPDF} disabledReason={nothingToExport}>
                    Export PDF
                </Button>
            </>}
        />
    );
};

export default TransactionHeader;
