'use client';

import { useState } from 'react';
import AppIcon from '@/components/ui/AppIcon';

interface Reply {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
}

interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  isResolved: boolean;
  replies: Reply[];
}

interface CommentThreadProps {
  comments: Comment[];
}

export default function CommentThread({ comments }: CommentThreadProps) {
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const toggleComment = (id: string) => {
    setExpandedComments((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleAddReply = (commentId: string) => {
    if (replyText.trim()) {
      // In a real app, this would send to API
      setReplyText('');
      setReplyingTo(null);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-semibold mb-4">Comments</h3>
      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="border border-border rounded-lg p-4 space-y-3"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">
                {comment.author.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="font-medium text-sm">{comment.author}</p>
                  <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{comment.content}</p>
                <div className="flex items-center gap-3 text-xs">
                  <button className="flex items-center gap-1 hover:text-accent transition-colors">
                    <AppIcon name="HandThumbUpIcon" size={14} />
                    <span>{comment.likes}</span>
                  </button>
                  <button
                    onClick={() => toggleComment(comment.id)}
                    className="hover:text-accent transition-colors"
                  >
                    {expandedComments.has(comment.id) ? 'Hide' : 'Show'} replies ({comment.replies.length})
                  </button>
                  {!comment.isResolved && (
                    <button className="text-success hover:opacity-80 transition-opacity flex items-center gap-1">
                      <AppIcon name="CheckCircleIcon" size={14} />
                      Resolve
                    </button>
                  )}
                </div>
              </div>
              {comment.isResolved && (
                <span className="text-success text-xs font-medium px-2 py-1 bg-success/10 rounded flex-shrink-0">
                  Resolved
                </span>
              )}
            </div>

            {/* Replies */}
            {expandedComments.has(comment.id) && (
              <div className="ml-11 space-y-3 pt-3 border-t border-border">
                {comment.replies.map((reply) => (
                  <div key={reply.id} className="flex gap-2">
                    <div className="w-7 h-7 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {reply.author.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="font-medium text-xs">{reply.author}</p>
                        <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{reply.content}</p>
                      <button className="flex items-center gap-1 hover:text-accent transition-colors mt-2 text-xs">
                        <AppIcon name="HandThumbUpIcon" size={12} />
                        <span>{reply.likes}</span>
                      </button>
                    </div>
                  </div>
                ))}

                {/* Reply Input */}
                {replyingTo === comment.id ? (
                  <div className="flex gap-2 mt-3 ml-9">
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Add a reply..."
                      className="flex-1 px-3 py-1 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      onClick={() => handleAddReply(comment.id)}
                      className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded hover:opacity-90 transition-opacity"
                    >
                      Send
                    </button>
                    <button
                      onClick={() => {
                        setReplyingTo(null);
                        setReplyText('');
                      }}
                      className="px-2 py-1 text-xs border border-border rounded hover:bg-muted transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setReplyingTo(comment.id)}
                    className="text-xs text-accent hover:opacity-80 transition-opacity ml-9"
                  >
                    Reply
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* New Comment Form */}
      <div className="mt-4 p-4 border border-border rounded-lg">
        <textarea
          placeholder="Add a comment..."
          className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          rows={3}
        ></textarea>
        <div className="flex gap-2 mt-2">
          <button className="flex-1 px-4 py-2 bg-primary text-primary-foreground text-sm rounded-lg hover:opacity-90 transition-opacity font-medium">
            Post Comment
          </button>
          <button className="px-4 py-2 border border-border text-sm rounded-lg hover:bg-muted transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
