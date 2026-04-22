import { getKhoaHocList } from '@/services/QuanLyKhoaHoc';
import { message } from 'antd';
import { useState } from 'react';
import type { IKhoaHoc } from '@/models/quanlykhoahoc/typing';

export default () => {
	const [danhSach, setDanhSach] = useState<IKhoaHoc[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [visibleForm, setVisibleForm] = useState<boolean>(false);
	const [isEdit, setEdit] = useState<boolean>(false);
	const [record, setRecord] = useState<Partial<IKhoaHoc>>({});
	const [isView, setIsView] = useState<boolean>(false);
	const [page, setPage] = useState<number>(1);
	const [limit, setLimit] = useState<number>(10);
	const [total, setTotal] = useState<number>(0);
	const [filters, setFilters] = useState<any>([]);
	const [sort, setSort] = useState<any>(undefined);
	const [selectedIds, setSelectedIds] = useState<string[]>([]);
	const [condition, setCondition] = useState<any>(undefined);
	const initFilter: any[] = [];

	const getModel = async () => {
		setLoading(true);
		try {
			let data = getKhoaHocList();

			if (filters && filters.length > 0) {
				filters.forEach((filter: any) => {
					if (filter.field === 'tenKhoaHoc' && filter.values?.[0]) {
						data = data.filter((item) =>
							item.tenKhoaHoc.toLowerCase().includes(filter.values[0].toLowerCase()),
						);
					}
					if (filter.field === 'giangVien' && filter.values && filter.values.length > 0) {
						data = data.filter((item) => filter.values.includes(item.giangVien));
					}
					if (filter.field === 'trangThai' && filter.values && filter.values.length > 0) {
						data = data.filter((item) => filter.values.includes(item.trangThai));
					}
				});
			}

			if (sort) {
				const field = Object.keys(sort)[0];
				const order = sort[field];
				data.sort((a: any, b: any) => {
					if (order === 1) return a[field] > b[field] ? 1 : -1;
					return a[field] < b[field] ? 1 : -1;
				});
			}

			setTotal(data.length);
			const startIndex = (page - 1) * limit;
			const paginatedData = data.slice(startIndex, startIndex + limit);
			setDanhSach(paginatedData);
		} finally {
			setLoading(false);
		}
	};

	const deleteManyModel = async (ids: string[]) => {
		message.success(`Đã xóa ${ids.length} khóa học`);
	};

	return {
		danhSach,
		loading,
		visibleForm,
		setVisibleForm,
		isEdit,
		setEdit,
		record,
		setRecord,
		isView,
		setIsView,
		page,
		setPage,
		limit,
		setLimit,
		total,
		filters,
		setFilters,
		sort,
		setSort,
		getModel,
		selectedIds,
		setSelectedIds,
		condition,
		setCondition,
		deleteManyModel,
		initFilter,
	};
};
