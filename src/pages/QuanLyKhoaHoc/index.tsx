import TableBase from '@/components/Table';
import { ETrangThaiKhoaHoc, LIST_GIANG_VIEN } from '@/models/quanlykhoahoc/typing';
import { deleteKhoaHoc } from '@/services/QuanLyKhoaHoc';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, message, Popconfirm, Space, Tag, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormKhoaHoc from './components/FormKhoaHoc';

const QuanLyKhoaHoc = () => {
	const { setVisibleForm, setEdit, setRecord, setIsView, getModel } = useModel('quanlykhoahoc.khoahoc');

	const handleEdit = (record: any) => {
		setRecord(record);
		setEdit(true);
		setIsView(false);
		setVisibleForm(true);
	};

	const handleView = (record: any) => {
		setRecord(record);
		setEdit(false);
		setIsView(true);
		setVisibleForm(true);
	};

	const handleDelete = async (id: string) => {
		try {
			await deleteKhoaHoc(id);
			message.success('Xóa khóa học thành công');
			getModel();
		} catch (error: any) {
			message.error(error.message || 'Có lỗi xảy ra');
		}
	};

	const columns = [
		{
			title: 'ID',
			dataIndex: 'id',
			width: 120,
			align: 'center',
		},
		{
			title: 'Tên khóa học',
			dataIndex: 'tenKhoaHoc',
			filterType: 'string',
			width: 250,
		},
		{
			title: 'Giảng viên',
			dataIndex: 'giangVien',
			width: 180,
			filterType: 'select',
			filterData: LIST_GIANG_VIEN,
		},
		{
			title: 'Số học viên',
			dataIndex: 'soLuongHocVien',
			width: 120,
			align: 'center',
			sortable: true,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			width: 150,
			align: 'center',
			filterType: 'select',
			filterData: Object.values(ETrangThaiKhoaHoc),
			render: (trangThai: ETrangThaiKhoaHoc) => {
				let color = 'blue';
				if (trangThai === ETrangThaiKhoaHoc.DA_KET_THUC) color = 'gray';
				if (trangThai === ETrangThaiKhoaHoc.TAM_DUNG) color = 'red';
				return <Tag color={color}>{trangThai.toUpperCase()}</Tag>;
			},
		},
		{
			title: 'Thao tác',
			width: 150,
			align: 'center',
			render: (record: any) => (
				<Space>
					<Tooltip title='Xem chi tiết'>
						<Button type='link' icon={<EyeOutlined />} onClick={() => handleView(record)} />
					</Tooltip>
					<Tooltip title='Chỉnh sửa'>
						<Button type='link' icon={<EditOutlined />} onClick={() => handleEdit(record)} />
					</Tooltip>
					<Popconfirm
						title='Bạn có chắc chắn muốn xóa khóa học này?'
						onConfirm={() => handleDelete(record.id)}
						okText='Xóa'
						cancelText='Hủy'
						disabled={record.soLuongHocVien > 0}
					>
						<Tooltip title={record.soLuongHocVien > 0 ? 'Không thể xóa khóa học đã có học viên' : 'Xóa'}>
							<Button type='link' danger icon={<DeleteOutlined />} disabled={record.soLuongHocVien > 0} />
						</Tooltip>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div>
			<TableBase
				title='Danh sách khóa học trực tuyến'
				modelName='quanlykhoahoc.khoahoc'
				columns={columns as any}
				Form={FormKhoaHoc}
				widthDrawer={800}
			/>
		</div>
	);
};

export default QuanLyKhoaHoc;
