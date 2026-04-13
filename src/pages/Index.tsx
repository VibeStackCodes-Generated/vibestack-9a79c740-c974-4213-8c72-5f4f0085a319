import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, CheckCircle2 } from 'lucide-react';
import { useTodos } from '@/hooks/useTodos';
import { TodoItem } from '@/components/TodoItem';

type Filter = 'all' | 'active' | 'completed';

export default function Index() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, remaining, completedCount } = useTodos();
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTodo(input);
    setInput('');
  };

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-background flex flex-col items-center px-4 py-12 sm:py-20">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <CheckCircle2 className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-semibold tracking-tight">Todo</h1>
        </div>

        {/* Add form */}
        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          <Input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1"
            autoFocus
          />
          <Button type="submit" size="icon" disabled={!input.trim()}>
            <Plus className="h-4 w-4" />
          </Button>
        </form>

        {/* List */}
        <Card className="overflow-hidden py-0 gap-0">
          {filtered.length === 0 ? (
            <div className="px-4 py-12 text-center text-muted-foreground text-sm">
              {todos.length === 0
                ? 'No tasks yet. Add one above!'
                : filter === 'active'
                ? 'No active tasks.'
                : 'No completed tasks.'}
            </div>
          ) : (
            filtered.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </Card>

        {/* Footer */}
        {todos.length > 0 && (
          <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
            <span>{remaining} item{remaining !== 1 ? 's' : ''} left</span>

            <div className="flex gap-1">
              {(['all', 'active', 'completed'] as Filter[]).map(f => (
                <Button
                  key={f}
                  variant={filter === f ? 'secondary' : 'ghost'}
                  size="sm"
                  className="h-7 px-2.5 text-xs capitalize"
                  onClick={() => setFilter(f)}
                >
                  {f}
                </Button>
              ))}
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs"
              onClick={clearCompleted}
              disabled={completedCount === 0}
            >
              Clear done
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
