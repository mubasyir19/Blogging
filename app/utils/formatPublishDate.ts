import dayjs from 'dayjs';

export const formatPublishDate = (dateString: string) => {
  if (!dateString || typeof dateString !== 'string') {
    return 'Tanggal tidak valid';
  }

  return dayjs(dateString).format('MMMM D, YYYY');
};
