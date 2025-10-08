import HelmetWrapper from '@/components/custom/helmet-wrapper'
import { UserTable } from '@/components/user/table/user-table'
import React from 'react'
const ListUsers: React.FC = () => {
    return (
        <>
            <HelmetWrapper title='Users' description='' />
            <UserTable />
        </>
    )
}

export default ListUsers;

