import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';
  constructor(private _taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this._taskService.getTasks().subscribe({
      next: (data: Task[]) => {
        this.tasks = data;
        this.isLoading = false;
      },
      error: (error: any) => {
        this.errorMessage = 'حدث خطأ في تحميل المهام';
        this.isLoading = false;
        console.error(error);
      }
    });
  }

  deleteTask(id: number): void {
    if (confirm('هل أنت متأكد من حذف هذه المهمة؟')) {
      this._taskService.deleteTask(id).subscribe({
        next: () => {
          this.tasks = this.tasks.filter(task => task.id !== id);
        },
        error: (error: any) => {
          console.error('خطأ في الحذف', error);
          alert('فشل حذف المهمة');
        }
      });
    }
  }
}
