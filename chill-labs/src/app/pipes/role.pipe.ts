import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'role'
})
export class RolePipe implements PipeTransform {

    transform(value: string | null | undefined): string {
        if (!value) return '';

        const roleMap: { [key: string]: string } = {
            'GUEST': 'Guest',
            'EMPLOYEE': 'Employee',
            'TEAMLEAD': 'Team Lead',
            'TEACHER': 'Teacher',
            'STUDENT': 'Student'
        };

        return roleMap[value] || value;
    }
}
