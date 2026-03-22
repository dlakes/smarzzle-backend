import { randomBytes } from 'crypto';
import { Readable } from 'stream';
import { BadRequestResponse } from './response.util';
import * as dotenv from 'dotenv';
import { createUser } from 'libs/common/integrations/stripes/index.service';
dotenv.config();

export function formatDate(startAt: Date, dateFormat: string = 'dd MMMM yyyy') {
  //return format(startAt, dateFormat);
}

export function formatTime(date: Date): string {
  const adjustedDate = new Date(date.getTime());
  adjustedDate.setHours(adjustedDate.getHours() - 1);
  const hours24 = adjustedDate.getHours();
  const minutes = adjustedDate.getMinutes();
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const minutesStr = minutes.toString().padStart(2, '0');
  const am_pm = hours24 < 12 ? 'AM' : 'PM';
  return `${hours12}:${minutesStr} ${am_pm}`;
}

export async function getDateTimeDifferenceInMinutes(
  endAt: Date,
  startAt: Date,
) {
  return Math.floor((endAt.getTime() - startAt.getTime()) / 60000);
}

export function generateRandomAlphanumeric(length: number) {
  return randomBytes(length).toString('hex').substring(0, length);
}

export function generateRandomAlphanumericUpperOnly(length: number) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array.from({ length }, () =>
    characters.charAt(Math.floor(Math.random() * characters.length)),
  ).join('');
}

export function generateRandomAlphanumericLowerOnly(length: number) {
  const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () =>
    characters.charAt(Math.floor(Math.random() * characters.length)),
  ).join('');
}

export function generateRandomBookingId() {
  return `SP${generateRandomAlphanumeric(6)}`;
}

export async function generateOTP() {
  // if (process.env.ENVIRONMENT == 'sandbox') {
  //   return process.env.DEFAULT_OTP;
  // } else {
  //   const code = Math.floor(1000 + Math.random() * 9000);
  //   return String(code);
  // }
  const code = Math.floor(1000 + Math.random() * 9000);
  return String(code);
}

export function removeSpecialCharacters(str: string): string {
  const pattern = /[^a-zA-Z0-9\s]/g;
  return str.replace(pattern, '');
}

export function slugify(text: string): string {
  return text
    .toLowerCase() // Convert the text to lowercase
    .replace(/[^a-zA-Z0-9]+/g, '-') // Replace non-alphanumeric characters with hyphens
    .replace(/^-+|-+$/g, '') // Remove hyphens from the beginning and end
    .trim(); // Trim any leading or trailing whitespace
}

export function increasePrice(price, percent) {
  const amount = Number(price) + (percent / 100) * price;
  return amount;
}

export function formatNumberAsCurrency(
  number: number,
  currency: string,
  factor: number,
): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(
    number * factor,
  );
}

export function formatDateRange(startDate: Date, endDate: Date): string {
  return `${startDate.toISOString().split('T')[0]} - ${endDate.toISOString().split('T')[0]}`;
}

export function paginate<T>(data: T[], page: number, limit: number) {
  const total = data.length;
  const totalPages = Math.ceil(total / limit);
  const paginatedData = data.slice((page - 1) * limit, page * limit);

  return {
    data: paginatedData,
    pagination: {
      total,
      page,
      limit,
      totalPages,
    },
  };
}

export function isUUID(str: string) {
  const regex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return regex.test(str);
}

export async function CurrentUser(currentUser: any, prisma: any) {
  console.log('CURRENT USER', currentUser);

  // First get minimal data to know user_type
  const baseUser = await prisma.user.findUnique({
    where: { id: currentUser.id },
    select: {
      id: true,
    },
  });

  if (!baseUser) return null;

  // Base fields shared by all
  const selectFields: any = {
    id: true,
    first_name: true,
    last_name: true,
    email: true,
    phone_number: true,
    avatar: true,
    dob: true,
    gender: true,
    is_verified: true
  };

  // if (baseUser.user_type !== 'ADMIN' || baseUser.user_type == 'SHOPPER') {
  //   selectFields.cards = true;
  // }

  // if (baseUser.user_type === 'SHOPPER') {
  //   selectFields.marqeta_cards = true;
  // }

  let user = await prisma.user.findUnique({
    where: { id: currentUser.id },
    select: selectFields,
  });

  return user;
}

export async function AdminUser(currentUser: any, prisma: any) {
  const selectFields: any = {
    id: true,
    first_name: true,
    last_name: true,
    email: true,
    phone_number: true,
    avatar: true,
    dob: true,
    gender: true,
    is_verified: true
  };

  const user = await prisma.user.findUnique({
    where: { id: currentUser.id },
    select: selectFields,
  });

  if (!user) return null;

  return {
    ...user,
    date_of_birth: user.date_of_birth
      ? user.date_of_birth.toISOString().split('T')[0]
      : null,
  };
}

export function formatLocalDate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export async function createFileKey(file: Express.Multer.File, environment: string) {
  const FILETYPE_MAP = {
    image: 'images',
  };

  const [type] = file.mimetype.split('/');
  const fileGroup = FILETYPE_MAP[type] || 'others';
  const filename = slugify(file.originalname.split('.')[0]);

  const fileKey = `${environment}/${fileGroup}/${filename}-${Date.now()}`;
  return fileKey;
}

export async function createStringArray(first: string, second: string, third: string) {
  return [first, second, third];
}