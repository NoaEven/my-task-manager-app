import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTaskContext } from '../../context/TaskContext';
import Button from './Button';
import SectionNav from './SectionNav';
import { COLORS, FONT } from './tokens';
import './ui.css';

/**
 * The header of every section page (Transactions, Clients, Portfolio, Budget, Notebook…):
 * back to Tasks, the page title, the page's own actions, and the section menu so the
 * other sections stay one click away.
 * - section: this page's key in NAV_ITEMS (marked as current in the menu)
 * - onBack: defaults to going back to the task list
 * - actions: buttons shown on the right of the title row
 */
const PageHeader = ({ section, title, subtitle, onBack, actions }) => {
    const { setAppView } = useTaskContext();
    const back = onBack || (() => setAppView('tasks'));

    return (
        <header className="page-header" style={{
            background: COLORS.paper, borderBottom: `4px solid ${COLORS.ink}`, fontFamily: FONT,
            position: 'sticky', top: 0, zIndex: 100,
        }}>
            {/* The app's red-yellow-blue strip, as on the task page. */}
            <div aria-hidden="true" style={{ height: 8, background: `linear-gradient(90deg, ${COLORS.red} 0 33.33%, ${COLORS.yellow} 33.33% 66.66%, ${COLORS.blue} 66.66% 100%)` }} />
            <div className="page-header-row" style={{
                display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', padding: '1rem 1.5rem',
            }}>
                <Button size="sm" icon={ArrowLeft} onClick={back}>Tasks</Button>
                <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                    <h1 style={{
                        margin: 0, fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.3px',
                        textTransform: 'uppercase', overflowWrap: 'anywhere',
                    }}>{title}</h1>
                    {subtitle && <div style={{ fontSize: '0.85rem', color: COLORS.muted, fontWeight: 500 }}>{subtitle}</div>}
                </div>
                {actions && (
                    <div className="page-header-actions" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {actions}
                    </div>
                )}
            </div>
            <div style={{ display: 'flex', borderTop: `2px solid ${COLORS.ink}`, padding: '0.5rem 1.5rem', background: COLORS.subtle }}>
                <SectionNav current={section} />
            </div>
        </header>
    );
};

export default PageHeader;
