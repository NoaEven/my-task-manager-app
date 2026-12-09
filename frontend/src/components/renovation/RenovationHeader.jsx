import React from 'react';
import { Plus, FileDown, X } from 'lucide-react';
import PageHeader from '../ui/PageHeader';
import Button from '../ui/Button';

const RenovationHeader = ({ onBackToTasks, showAddForm, setShowAddForm, itemCount, exportCSV }) => (
    <PageHeader
        section="renovation"
        title="Renovation Tracker"
        onBack={onBackToTasks}
        actions={<>
            <Button size="sm" variant="primary" icon={FileDown} onClick={exportCSV}
                disabledReason={itemCount === 0 ? 'No items to export yet' : undefined}>CSV</Button>
            <Button size="sm" variant={showAddForm ? 'plain' : 'primary'} icon={showAddForm ? X : Plus}
                onClick={() => setShowAddForm(s => !s)}>
                {showAddForm ? 'Close form' : 'Add Item'}
            </Button>
        </>}
    />
);

export default RenovationHeader;
