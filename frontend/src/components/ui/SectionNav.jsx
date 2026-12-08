import React from 'react';
import { DollarSign, Tag, BarChart3, PiggyBank, BookOpen, Wrench } from 'lucide-react';
import { useTaskContext } from '../../context/TaskContext';

// The app's sections, in menu order. Used by the task header and by every section page.
export const NAV_ITEMS = [
    { key: 'transactions', label: 'Transactions', icon: DollarSign, btnClass: 'btn-blue' },
    { key: 'clients',      label: 'Clients',      icon: Tag,         btnClass: 'btn-yellow', hideForShared: true },
    { key: 'portfolio',    label: 'Portfolio',    icon: BarChart3,   btnClass: 'btn-green' },
    { key: 'budget',       label: 'Budget',       icon: PiggyBank,   btnClass: 'btn-red',  hideForShared: true },
    { key: 'notebook',     label: 'Notebook',     icon: BookOpen,    btnClass: 'btn-white', hideForShared: true },
    { key: 'renovation',   label: 'Renovation',   icon: Wrench,      btnClass: 'btn-red',  hideForShared: true },
];

/** The sections this user may open and has not hidden in "Visible Tabs". */
export const useVisibleSections = () => {
    const { isAdmin, isSharedUser, isLimitedUser, navVisibility } = useTaskContext();
    return NAV_ITEMS.filter(({ key, hideForShared }) => {
        if (isSharedUser && hideForShared) return false;
        if (!isAdmin && !isSharedUser && !isLimitedUser && key !== 'renovation') return false;
        return navVisibility[key] !== false;
    });
};

const ICN = { display: 'inline', verticalAlign: 'middle', marginRight: '4px' };

/**
 * A row of section buttons. The outer box scrolls; the inner row centres itself with
 * margin:auto (justify-content:center on a scrolling box pushes the first buttons off
 * the left edge, where they can never be scrolled back to).
 * current: the open section, marked and not clickable. children: extra buttons at the end.
 */
const SectionNav = ({ current, className = '', children }) => {
    const { setAppView } = useTaskContext();
    const sections = useVisibleSections();

    return (
        <nav aria-label="Sections" className={className}
            style={{ display: 'flex', flex: 1, minWidth: 0, overflowX: 'auto', paddingBottom: 2 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'nowrap', alignItems: 'center', margin: '0 auto' }}>
                {sections.map(({ key, label, icon: Icon, btnClass }) => {
                    const isCurrent = key === current;
                    return (
                        <button key={key} type="button" className={`btn ${btnClass}`}
                            onClick={isCurrent ? undefined : () => setAppView(key)}
                            aria-current={isCurrent ? 'page' : undefined}
                            style={{
                                whiteSpace: 'nowrap', flexShrink: 0,
                                ...(isCurrent && { outline: '3px solid #000', outlineOffset: 2, cursor: 'default' }),
                            }}>
                            <Icon size={16} style={ICN} aria-hidden="true" />{label}
                        </button>
                    );
                })}
                {children}
            </div>
        </nav>
    );
};

export default SectionNav;
