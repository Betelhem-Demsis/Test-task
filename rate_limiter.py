import time

WINDOW = 60
LIMIT = 3

user_requests = {}

def rate_limiter(user_id):
    now = time.time()

    if user_id not in user_requests:
        user_requests[user_id] = [now]
        return True

    timestamps = user_requests[user_id]

    timestamps = [ts for ts in timestamps if now - ts < WINDOW]
    user_requests[user_id] = timestamps

    if len(timestamps) >= LIMIT:
        return False

    timestamps.append(now)
    return True

for i in range(5):
    allowed = rate_limiter("user1")
    print(f"Request {i+1}: {'passed' if allowed else 'blocked'}")
    time.sleep(0.5)

#output
# Request 1: passed
# Request 2: passed
# Request 3: passed
# Request 4: blocked
# Request 5: blocked