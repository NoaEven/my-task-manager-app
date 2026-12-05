import React from 'react';
import { Plus, AlertCircle, CheckCircle, X } from 'lucide-react';
import PageHeader from '../ui/PageHeader';
import Button from '../ui/Button';

const colors = {
    secondary: '#FFD500',
    accent: '#FF0000',
    text: '#000',
    border: '#000'
};

const StockPortfolioHeader = ({ onBackToTasks, onAddEntry, hasTab = true, error, success, onClearError, onClearSuccess }) => {
    return (
        <>
            <PageHeader
                section="portfolio"
                title="Stock Portfolio"
                onBack={onBackToTasks}
                actions={
                    <Button size="sm" variant="accent" icon={Plus} onClick={onAddEntry}
                        disabledReason={hasTab ? undefined : 'Create a tab first'}>Add Entry</Button>
                }
            />

            {error && (
                <div style={{
                    background: colors.accent,
                    color: '#fff',
                    padding: '1rem 2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    fontSize: '1.05rem',
                    borderBottom: `3px solid ${colors.border}`
                }}>
                    <AlertCircle size={22} />
                    {error}
                    <button onClick={onClearError} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#fff' }}>
                        <X size={20} />
                    </button>
                </div>
            )}

            {success && (
                <div style={{
                    background: colors.secondary,
                    color: colors.text,
                    padding: '1rem 2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    fontSize: '1.05rem',
                    borderBottom: `3px solid ${colors.border}`
                }}>
                    <CheckCircle size={22} />
                    {success}
                    <button onClick={onClearSuccess} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: colors.text }}>
                        <X size={20} />
                    </button>
                </div>
            )}
        </>
    );
};

export default StockPortfolioHeader;
