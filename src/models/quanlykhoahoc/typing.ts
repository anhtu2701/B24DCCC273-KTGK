export enum ETrangThaiKhoaHoc {
	DANG_MO = 'Đang mở',
	DA_KET_THUC = 'Đã kết thúc',
	TAM_DUNG = 'Tạm dừng',
}

export interface IKhoaHoc {
	id: string;
	tenKhoaHoc: string;
	giangVien: string;
	soLuongHocVien: number;
	trangThai: ETrangThaiKhoaHoc;
	moTa?: string;
}

export const LIST_GIANG_VIEN = [
	'nhannv',
	'tuancy',
	'thuongvv',
	'linhntt',
];
