import React from 'react';
import { PiggyBank } from 'lucide-react';
import CreateFirstTab from '../ui/CreateFirstTab';

const BudgetCreateFirstTab = ({ onCreateTab }) => (
    <CreateFirstTab
        icon={PiggyBank}
        title="Create your first budget tab"
        text="Each tab holds its own budget entries. Create a tab to get started."
        onCreate={onCreateTab}
    />
);

export default BudgetCreateFirstTab;
