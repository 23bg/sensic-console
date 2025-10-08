import HelmetWrapper from '@/components/custom/helmet-wrapper'
import { DeviceTable } from '@/components/device/table/device-table'

const ListDevices : React.FC = () => {
  return (
    <>
      <HelmetWrapper title='Devices' description='Nothing' />
      <DeviceTable />
    </>
  )
}

export default ListDevices