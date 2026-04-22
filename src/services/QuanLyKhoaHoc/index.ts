import type { IKhoaHoc } from '@/models/quanlykhoahoc/typing';

const STORAGE_KEY = 'quan_ly_khoa_hoc_data';

export const getKhoaHocList = (): IKhoaHoc[] => {
	const data = localStorage.getItem(STORAGE_KEY);
	return data ? JSON.parse(data) : [];
};

export const saveKhoaHocList = (list: IKhoaHoc[]) => {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
};

export const addKhoaHoc = (khoaHoc: IKhoaHoc) => {
	const list = getKhoaHocList();
	if (list.some((item) => item.tenKhoaHoc === khoaHoc.tenKhoaHoc)) {
		throw new Error('Tên khóa học đã tồn tại');
	}
	list.push(khoaHoc);
	saveKhoaHocList(list);
	return true;
};

export const updateKhoaHoc = (khoaHoc: IKhoaHoc) => {
	const list = getKhoaHocList();
	const index = list.findIndex((item) => item.id === khoaHoc.id);
	if (index === -1) throw new Error('Không tìm thấy khóa học');
	if (list.some((item) => item.tenKhoaHoc === khoaHoc.tenKhoaHoc && item.id !== khoaHoc.id)) {
		throw new Error('Tên khóa học đã tồn tại');
	}
	list[index] = khoaHoc;
	saveKhoaHocList(list);
	return true;
};

export const deleteKhoaHoc = (id: string) => {
	const list = getKhoaHocList();
	const khoaHoc = list.find((item) => item.id === id);
	if (!khoaHoc) throw new Error('Không tìm thấy khóa học');
	if (khoaHoc.soLuongHocVien > 0) {
		throw new Error('Chỉ cho phép xóa khóa học chưa có học viên');
	}
	const newList = list.filter((item) => item.id !== id);
	saveKhoaHocList(newList);
	return true;
};
