import React from 'react';
import { Wallet } from 'lucide-react';
import { useBankTransactionContext } from '../../context/BankTransactionContext';
import SharedCreateFirstTab from '../ui/CreateFirstTab';

const CreateFirstTab = () => {
    const { tabs, handleCreateFirstTab } = useBankTransactionContext();
    if (tabs.length > 0) return null;

    return (
        <SharedCreateFirstTab
            icon={Wallet}
            title="Create your first tab"
            text="Each tab has its own separate bank transactions. Create a tab to get started."
            onCreate={handleCreateFirstTab}
        />
    );
};

export default CreateFirstTab;
