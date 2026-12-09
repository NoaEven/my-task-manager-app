import React, { useState } from 'react';
import Button from './Button';
import EmptyState from './EmptyState';
import { BORDER, FONT } from './tokens';

/**
 * "Create your first tab" screen shared by Transactions, Budget and Portfolio.
 * onCreate(name) returns something truthy when the tab was created.
 */
const CreateFirstTab = ({ icon, title, text, onCreate }) => {
    const [name, setName] = useState('');
    const trimmed = name.trim();

    const submit = async (e) => {
        e.preventDefault();
        if (!trimmed) return;
        if (await onCreate(trimmed)) setName('');
    };

    return (
        <EmptyState icon={icon} title={title} text={text}>
            <form onSubmit={submit} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}>
                <label htmlFor="first-tab-name" className="sr-only">Tab name</label>
                <input
                    id="first-tab-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Personal"
                    style={{
                        padding: '0.7rem 1rem', border: BORDER, fontSize: '1rem',
                        fontFamily: FONT, flex: '1 1 180px', maxWidth: 260, minWidth: 0,
                    }}
                />
                <Button type="submit" variant="primary" disabledReason={trimmed ? undefined : 'Type a tab name first'}>
                    Create
                </Button>
            </form>
        </EmptyState>
    );
};

export default CreateFirstTab;
