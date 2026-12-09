import React from 'react';
import { FileDown, Upload, Plus } from 'lucide-react';
import PageHeader from '../ui/PageHeader';
import Button from '../ui/Button';

export const BudgetHeader = ({ onBackToTasks, exportBudgetCSV, activeTabId, entriesCount, openAdd, onUpload, renovationMode }) => {
    const noTab = activeTabId == null ? 'Create a tab first' : undefined;
    return (
        <PageHeader
            section={renovationMode ? 'renovation' : 'budget'}
            title={renovationMode ? 'Renovation Budget' : 'Budget Planner'}
            onBack={onBackToTasks}
            actions={<>
                <Button size="sm" variant="primary" icon={FileDown} onClick={() => exportBudgetCSV(activeTabId)}
                    disabledReason={noTab || (entriesCount === 0 ? 'No entries to export yet' : undefined)}>CSV</Button>
                <Button size="sm" variant="primary" icon={Upload} onClick={onUpload} disabledReason={noTab}>Upload</Button>
                <Button size="sm" variant="success" icon={Plus} onClick={() => openAdd('income')} disabledReason={noTab}>
                    {renovationMode ? 'Future Payment' : 'Income'}
                </Button>
                <Button size="sm" variant="danger" icon={Plus} onClick={() => openAdd('outcome')} disabledReason={noTab}>
                    {renovationMode ? 'Paid' : 'Expense'}
                </Button>
            </>}
        />
    );
};

export default BudgetHeader;
