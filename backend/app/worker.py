from taskiq import TaskiqScheduler
from taskiq.schedule_sources import LabelScheduleSource
from taskiq_redis import ListQueueBroker

from app.config import settings

broker = ListQueueBroker(settings.redis_url)
scheduler = TaskiqScheduler(broker, sources=[LabelScheduleSource(broker)])


@broker.task(schedule=[{"cron": "* * * * *"}])
async def digest_tick() -> None:
    """Every minute: find users whose Digest time is due and enqueue one send task each."""
    # TODO: query due users, enqueue send_digest(user_id).
