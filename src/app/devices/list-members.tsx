import { ListPageWrapper } from '@/components/custom/page-wrapper'
import React from 'react'

export default function ListMembers() {
    return (
        <ListPageWrapper
            title="Members"
            subtitle="Manage and view all registered members"
            createHref={''}
            showInitialLoadingOnly
            createLabel="Add Member   "
            showSearch={true}
            // onFilterClick={() => { }}
            // showFilters
            onExport={() => { }}
            onRefresh={() => { }}
            showExport
            dropdownSlot={<></>}
            showRefresh
            showBackButton
            searchPlaceholder="Search merchants..."
            searchValue={''}
            onSearchChange={() => { }}
            isLoading={false}
            error={null}
            onRetry={() => { }} 
            children={undefined}        
            >
        </ListPageWrapper>
    )
}

