export interface HeaderFilterItem {
  id: number;
  name: string;
  query: string;
}

export const HeaderFilterItems: HeaderFilterItem[] = [
  { id: 1, name: "ارزان ترین", query: "asc" },
  { id: 2, name: "گران ترین", query: "desc" },
];

//// createt book  setting////
export const Languages = {
  PERSIAN: "PERSIAN",
  ENGLISH: "ENGLISH",
  ARABIC: "ARABIC",
  FRENCH: "FRENCH",
  GERMAN: "GERMAN",
} as const;

export type SelectOption<T extends string | number = string> = {
  value: T;
  label: string;
};

export const languageOptions: SelectOption<Language>[] = [
  { value: Languages.PERSIAN, label: "فارسی" },
  { value: Languages.ENGLISH, label: "انگلیسی" },
  { value: Languages.ARABIC, label: "عربی" },
  { value: Languages.FRENCH, label: "فرانسوی" },
  { value: Languages.GERMAN, label: "آلمانی" },
];

export type Language = (typeof Languages)[keyof typeof Languages];
// => "PERSIAN" | "ENGLISH" | "ARABIC" | "FRENCH" | "GERMAN"
/// the input for creating new book ////
export type CreateBookType = {
  title: string;
  description: string | null;
  publisher: string | null;
  translator: string | null;
  language: Language;
  publicationYear: number;
  pages: number;
  price: number;
  costPrice: number;
  stock: number;
  categoryId: number;
  subcategoryId: number;
};

/// input for updating a book///
export type UpdateBookType = {
  id: number;
  status: boolean;
  title: string;
  description: string | null;
  publisher: string | null;
  translator: string | null;
  language: Language;
  publicationYear: number;
  pages: number;
  price: number;
  costPrice: number;
  stock: number;
  categoryId: number;
  subcategoryId: number;
};
export type singleBook = {
  id: number;
  title: string;
  coverImageUrl: string | null;
  description: string | null;
  publisher: string | null;
  translator: string | null;
  language: Language;
  publicationYear: number;
  pages: number;
  status: boolean;
  price: number;
  costPrice: number;
  stock: number;
  categoryId: number;

  subCategoryId: number;
};
export type product = {
  id: number;
  title: string;
  coverImageUrl: string | null;
  price: number;
  inStock: boolean;
};

type Page = {
  content: product[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};
/// filtered prodcut reposne ///
export type productResponse = {
  message: string;
  data: Page;
};
/// get reposne from book by id ///
export type SingBookRespopnse = {
  message: string;
  data: singleBook;
};
/// resposne we recieve afterupload iamge
export type UploadBookImageResponse = {
  message: string;
  data: { file: string };
};

/// upload iamge input
export type UploadBookImageVariables = {
  id?: number;
  formData: FormData;
};

export interface BookbyYear {
  publicationYear: number;
  bookCount: number;
  totalBooks: number;
}
/// book response group by year  for home page///

export interface BookResponseByYear {
  message: string;
  data: BookbyYear[];
}

/// latest four book for each active category ///
export interface LatestBooks {
  id: number;
  title: string;
  coverImageUrl: string | null;
  price: number;
  categoryName: string;
  inStock: true;
}

export interface LatestBooksByCategoryName {
  categoryName: string;
  latestBooks: LatestBooks[];
}

export interface LatestBooksResponse {
  message: string;
  data: LatestBooksByCategoryName[];
}

/// update user info ///
export interface UpdateUserInfoRequest {
  name: string;
  lastName: string;
  email: string;
}
/// update user info response  ///
export interface UpdateUserInfoResponse {
  message: string;
  data: string | null;
}

// get tyhe single book ///
export type Singlebook = {
  id: number;
  title: string;
  status: boolean;
  language: string;
  pages: number;
  price: number;
  costPrice: number;
  stock: number;
  publicationYear: number;
  description: string | null;
  publisher: string | null;
  translator: string | null;
  coverImageUrl: string | null;
  categoryId: number | null;
  subCategoryId: number | null;
};

export type SingleBookResponse = {
  message: string;
  data: SingBookRespopnse;
};
