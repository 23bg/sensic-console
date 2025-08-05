import { ListPageWrapper } from '@/components/custom/page-wrapper'
import React from 'react'

function ListDevices() {
    return (
        <ListPageWrapper
            title="Merchants"
            subtitle="Manage and view all registered merchants"
            createHref={''}
            showInitialLoadingOnly
            createLabel="Add Merchant"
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

export default ListDevices