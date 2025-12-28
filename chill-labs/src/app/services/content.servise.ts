import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ContentService {

  private baseUrl =  `${environment.API_URL}`;

  constructor(private http: HttpClient) { }

getContentList(subCategoryId: string, page: number, limit: number) {
  return this.http.get(
    `${this.baseUrl}/sub-categories/${subCategoryId}/contents?page=${page}&limit=${limit}`
  );
}

addContent(subCategoryId: string, payload: any) {
  return this.http.post(
    `${this.baseUrl}/sub-categories/${subCategoryId}/content`,
    payload
  );
}
getContentById(subCategoryId: string, contentId: string) {
  return this.http.get(
    `${this.baseUrl}/sub-categories/${subCategoryId}/content/${contentId}`
  );
}

updateContent(subCategoryId: string, contentId: string, payload: any) {
  return this.http.put(
    `${this.baseUrl}/sub-categories/${subCategoryId}/content/${contentId}`,
    payload
  );  
} 
toggleDeleteContent(subCategoryId: string, contentId: string) {
  return this.http.patch(
    `${this.baseUrl}/sub-categories/content`,
    {
      subCategoryId,
      contentId
    }
  );
}

reorderContents(subCategoryId: string, orderedIds: string[], startIndex: number = 0) {
  return this.http.post(`${this.baseUrl}/sub-categories/${subCategoryId}/content/reorder`, { 
    orderedIds, 
    startIndex 
  });
}



}
