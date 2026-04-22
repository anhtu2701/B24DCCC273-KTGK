import TinyEditor from '@/components/TinyEditor';
import { ETrangThaiKhoaHoc, LIST_GIANG_VIEN } from '@/models/quanlykhoahoc/typing';
import { addKhoaHoc, updateKhoaHoc } from '@/services/QuanLyKhoaHoc';
import { Button, Form, Input, InputNumber, message, Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormKhoaHoc = () => {
	const [form] = Form.useForm();
	const { visibleForm, setVisibleForm, isEdit, isView, record, getModel } = useModel('quanlykhoahoc.khoahoc');

	useEffect(() => {
		if (visibleForm) {
			if ((isEdit || isView) && record) {
				form.setFieldsValue(record);
			} else {
				form.resetFields();
				form.setFieldsValue({
					trangThai: ETrangThaiKhoaHoc.DANG_MO,
					soLuongHocVien: 0,
				});
			}
		}
	}, [visibleForm, isEdit, isView, record]);

	const onFinish = async (values: any) => {
		try {
			if (isEdit && record) {
				await updateKhoaHoc({ ...values, id: record.id });
				message.success('Cập nhật khóa học thành công');
			} else {
				await addKhoaHoc({ ...values, id: Date.now().toString() });
				message.success('Thêm mới khóa học thành công');
			}
			setVisibleForm(false);
			getModel();
		} catch (error: any) {
			message.error(error.message || 'Có lỗi xảy ra');
		}
	};

	return (
		<div style={{ padding: 24 }}>
			<h2 style={{ marginBottom: 24 }}>
				{isView ? 'Chi tiết khóa học' : isEdit ? 'Chỉnh sửa khóa học' : 'Thêm mới khóa học'}
			</h2>
			<Form form={form} layout='vertical' onFinish={onFinish} disabled={isView}>
				<Form.Item
					name='tenKhoaHoc'
					label='Tên khóa học'
					rules={[
						{ required: true, message: 'Vui lòng nhập tên khóa học' },
						{ max: 100, message: 'Tên khóa học tối đa 100 ký tự' },
					]}
				>
					<Input placeholder='Nhập tên khóa học' />
				</Form.Item>

				<Form.Item name='giangVien' label='Giảng viên' rules={[{ required: true, message: 'Vui lòng chọn giảng viên' }]}>
					<Select placeholder='Chọn giảng viên'>
						{LIST_GIANG_VIEN.map((gv) => (
							<Select.Option key={gv} value={gv}>
								{gv}
							</Select.Option>
						))}
					</Select>
				</Form.Item>

				<Form.Item
					name='soLuongHocVien'
					label='Số lượng học viên'
					rules={[{ required: true, message: 'Vui lòng nhập số lượng học viên' }]}
				>
					<InputNumber min={0} style={{ width: '100%' }} placeholder='Nhập số lượng học viên' />
				</Form.Item>

				<Form.Item name='trangThai' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
					<Select>
						{Object.values(ETrangThaiKhoaHoc).map((status) => (
							<Select.Option key={status} value={status}>
								{status}
							</Select.Option>
						))}
					</Select>
				</Form.Item>

				<Form.Item name='moTa' label='Mô tả khóa học'>
					<TinyEditor />
				</Form.Item>

				<Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
					<Button onClick={() => setVisibleForm(false)} style={{ marginRight: 8 }}>
						{isView ? 'Đóng' : 'Hủy'}
					</Button>
					{!isView && (
						<Button type='primary' htmlType='submit'>
							{isEdit ? 'Cập nhật' : 'Thêm mới'}
						</Button>
					)}
				</Form.Item>
			</Form>
		</div>
	);
};

export default FormKhoaHoc;
