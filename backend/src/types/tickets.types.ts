type priority = 'Low' | 'Medium' | 'High' | 'Critical';
type status = 'Open' | 'In Progress' | 'Resolved' | 'Closed';

export type tickets = {
    title: string,
    description?: string,
    priority: priority,
    status: status,
}